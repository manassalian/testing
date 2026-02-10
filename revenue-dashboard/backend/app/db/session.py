from ..config import get_settings
import logging
from typing import AsyncGenerator
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine, async_sessionmaker
from sqlalchemy.orm import declarative_base
# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)
settings = get_settings()
Base = declarative_base()


username = settings.DB_USER
password = settings.DB_PASSWORD
host     = settings.DB_HOSTNAME
port     = settings.DB_PORT
dbname   = settings.DBNAME

class PostgresInteractor:
    def __init__(self):
        # Configuration
        self.database_url = f"postgresql+asyncpg://{username}:{password}@{host}:{port}/{dbname}"
        self.pool_size    = settings.POOL_SIZE
        self.max_overflow = settings.MAX_OVERFLOW
        self.pool_timeout = settings.POOL_TIMEOUT
        self.pool_recycle = settings.POOL_RECYCLE
        # Initialize to None, will be set during setup
        self.engine = None
        self.async_session_maker = None

    async def setup(self):
        """Initialize the database engine and session factory"""
        self.engine = create_async_engine(
            self.database_url,
            echo=False,  # Set to True for SQL query logging
            future=True,
            pool_size=self.pool_size,
            max_overflow=self.max_overflow,
            pool_timeout=self.pool_timeout,
            pool_recycle=self.pool_recycle,
            pool_pre_ping=True,  # Verify connections are still alive before using them
        )

        self.async_session_maker = async_sessionmaker(
            self.engine,
            class_=AsyncSession,
            expire_on_commit=False,
            autocommit=False,
            autoflush=False
        )

        print("Database connection pool initialized")

    async def dispose(self):
        """Close all connections in the pool"""
        if self.engine:
            await self.engine.dispose()
            print("Database connection pool closed")

    async def get_session(self) -> AsyncGenerator[AsyncSession, None]:
        """Get an async session from the session factory"""
        if self.async_session_maker is None:
            await self.setup()

        async with self.async_session_maker() as session:
            try:
                yield session
                await session.commit()
            except Exception:
                await session.rollback()
                raise
            finally:
                await session.close()
# Create a global instance of the Database class
db = PostgresInteractor()