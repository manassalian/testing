import asyncio
import logging
from ..config import get_settings


from sqlalchemy import MetaData
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import NullPool

from sqlalchemy.orm import declarative_base
Base = declarative_base()

# from internal.exceptions import ExternalServiceException


class ExternalServiceException(Exception):
    """
    Exception raised when an external service returns a 502, 503, or 504 error.
    """
 
    def __init__(self, status_code: int, detail: str = None):
        if detail is None:
            detail = f"External service unavailable. Received status code: {status_code}"
        super().__init__(detail)
        self.status_code = status_code
        self.detail = detail
 
    def to_dict(self):
        return {
            "status_code": self.status_code,
            "detail": self.detail
        }


logger = logging.getLogger(__name__)

settings = get_settings()

database_url = f'postgresql+asyncpg://{settings.DB_USER}:{settings.DB_PASSWORD}@{settings.DB_HOSTNAME}/{settings.DBNAME}'

engine_kwargs = {
    'pool_size': 20,  # default pool
    'max_overflow': 30,
    'pool_pre_ping': True,
    'pool_recycle': 3600,  # seconds
    'connect_args': {
        "command_timeout": 60,
        "server_settings": {
            "application_name": "chatbot_backend",
        }
    }
}

# In local dev, avoid keeping idle server connections between requests/reloads
if getattr(settings, 'ENVIRONMENT', 'local') == 'local':
    engine_kwargs['poolclass'] = NullPool
    # Remove pooling parameters that don't work with NullPool
    engine_kwargs.pop('pool_size', None)
    engine_kwargs.pop('max_overflow', None)
    engine_kwargs.pop('pool_pre_ping', None)
    engine_kwargs.pop('pool_recycle', None)

engine = create_async_engine(database_url, **engine_kwargs)
async_session = sessionmaker(bind=engine, class_=AsyncSession, expire_on_commit=False)

metadata = MetaData()


def raise_db_exception(e: Exception, context: str = "database"):
    """Raise appropriate ExternalServiceException based on error content."""
    msg = str(e).lower()
    if isinstance(e, asyncio.TimeoutError) or "timeout" in msg:
        logger.error(f"DATABASE_TIMEOUT : {context} timeout - operation took too long")
        raise ExternalServiceException(504, f"{context} timeout - operation took too long")
    if "refused" in msg or "unreachable" in msg or "connect" in msg:
        logger.error(f"DATABASE_UNREACHABLE : {context} unreachable - connection issue")
        raise ExternalServiceException(502, f"{context} unreachable - connection issue")
    if "pool" in msg or "too many connections" in msg:
        logger.error(f"DATABASE_TOO_MANY_CONNECTIONS : {context} temporarily unavailable - too many connections")
        raise ExternalServiceException(503, f"{context} temporarily unavailable - too many connections")
    raise e


async def get_db():
    """Dependency that provides a database session.

    This creates a new async session for each request and ensures
    it is properly closed after the request is complete.

    Note: Database tables are created at application startup via
    initialize_database() in db_init.py, not on first request.

    Yields:
        AsyncSession: An async database session

    Raises:
        ExternalServiceException: DB error responses based on failure types.

    Example:
        @app.get("/users")
        async def get_users(db: AsyncSession = Depends(get_db)):
            result = await db.execute(select(User))
            return result.scalars().all()
    """
    try:
        async with asyncio.timeout(60):
            async with async_session() as session:
                logger.debug("Database session created")
                # Yield control to the request handler; context manager will close the session
                yield session
                logger.debug("Database session scope finished")
    except Exception as e:
        raise_db_exception(e, context="Database session")


async def dispose_engine():
    """Dispose the engine/pool to actively close connections (used on app shutdown/reload)."""
    try:
        # Prefer async dispose if available
        dispose = getattr(engine, "dispose", None)
        if dispose is not None:
            result = dispose()
            if asyncio.iscoroutine(result):
                await result
            # If result is None, dispose was synchronous and already executed
            logger.info("Database engine disposed")
        else:
            # Fallback via sync_engine if present
            if hasattr(engine, "sync_engine"):
                engine.sync_engine.dispose()
                logger.info("Database sync engine disposed")
    except Exception as e:
        logger.warning(f"Error disposing database engine: {e}")
 