"""
Pytest configuration and fixtures for backend tests.
"""

import pytest
import asyncio
from httpx import AsyncClient, ASGITransport
from unittest.mock import AsyncMock, MagicMock
from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine
from sqlalchemy.orm import sessionmaker
from app.main import app
from app.api.v1.endpoints.deps import get_db
from app.util.token import TokenService
import uuid


# Configure pytest markers
def pytest_configure(config):
    """Register custom pytest markers."""
    config.addinivalue_line("markers", "smoke: Quick smoke tests")
    config.addinivalue_line("markers", "regression: Regression tests")
    config.addinivalue_line("markers", "integration: Integration tests")
    config.addinivalue_line("markers", "unit: Unit tests")
    config.addinivalue_line("markers", "auth: Authentication tests")
    config.addinivalue_line("markers", "api: API endpoint tests")


@pytest.fixture(scope="session")
def event_loop():
    """Create an event loop for the test session."""
    loop = asyncio.get_event_loop_policy().new_event_loop()
    yield loop
    loop.close()


@pytest.fixture
async def test_client():
    """Create an async httpx test client."""
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        yield client


@pytest.fixture
def override_authenticate_client():
    """Override authentication dependency."""
    async def mock_authenticate():
        return {
            "email": "test@example.com",
            "name": "Test User",
            "sub": str(uuid.uuid4())
        }
    
    return mock_authenticate


@pytest.fixture
def override_get_db():
    """Override database dependency with a mock session."""
    async def mock_get_db():
        mock_session = MagicMock(spec=AsyncSession)
        yield mock_session
    
    return mock_get_db


@pytest.fixture
def mock_user_data():
    """Provide mock user data for tests."""
    return {
        "user_id": uuid.uuid4(),
        "email": "test@example.com",
        "role": "user",
        "can_access_all": False,
        "is_active": True
    }


@pytest.fixture
def mock_bu_mapping_data():
    """Provide mock BU mapping data for tests."""
    return {
        "bu_id": "bu-001",
        "bu_name": "Test Business Unit",
        "div_id": "div-001",
        "div_name": "Test Division"
    }


@pytest.fixture
async def async_db_session():
    """Create a mock async database session."""
    session = AsyncMock(spec=AsyncSession)
    session.execute = AsyncMock()
    session.commit = AsyncMock()
    session.rollback = AsyncMock()
    session.close = AsyncMock()
    return session


@pytest.fixture
def override_get_current_user():
    """Override get_current_user dependency for testing."""
    async def mock_get_current_user():
        return {
            "email": "test@example.com",
            "user_id": str(uuid.uuid4()),
            "role": "user",
            "bu_id": "bu-001",
            "bu_name": "Test BU"
        }
    return mock_get_current_user


@pytest.fixture
async def authed_client(test_client, override_get_current_user, override_get_db):
    """Create a test client with auth and db dependency overrides applied.

    Yields an AsyncClient whose underlying app already has
    ``get_current_user`` and ``get_db`` overridden so every request
    is treated as authenticated.
    """
    from app.api.v1.endpoints.deps import get_current_user
    test_app = test_client._transport.app
    test_app.dependency_overrides[get_current_user] = override_get_current_user
    test_app.dependency_overrides[get_db] = override_get_db
    yield test_client
    test_app.dependency_overrides.clear()


@pytest.fixture
def mock_revenue_filter():
    """Provide mock revenue filter data for tests."""
    return {
        "bu_ids": ["bu-001"],
        "start_date": "2024-01-01",
        "end_date": "2024-12-31"
    }
