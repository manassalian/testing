"""
Tests for admin endpoints.

This module tests admin functionality (/admin/register).
"""

import pytest
from httpx import AsyncClient
from unittest.mock import patch, AsyncMock
from app.config import get_settings

settings = get_settings()


@pytest.mark.api
@pytest.mark.asyncio
class TestAdminEndpoints:
    """Test suite for admin endpoints."""

    @pytest.mark.smoke
    async def test_register_user_success(self, test_client: AsyncClient, override_get_db):
        """Test registering a user with valid SUPER_USER token."""
        test_app = test_client._transport.app
        from app.api.v1.endpoints.deps import get_db
        test_app.dependency_overrides[get_db] = override_get_db

        with patch("app.api.v1.endpoints.admin.UserService.get_user_by_email", new_callable=AsyncMock) as mock_get, \
             patch("app.api.v1.endpoints.admin.UserService.create_user", new_callable=AsyncMock) as mock_create:
            mock_get.return_value = None  # user doesn't exist
            mock_create.return_value = True

            response = await test_client.post(
                "/admin/register",
                json={
                    "email": "new@example.com",
                    "secret_key": "hashed-secret",
                    "role": "user",
                },
                headers={"Authorization": f"Bearer {settings.SUPER_USER}"},
            )

            assert response.status_code == 201

        test_app.dependency_overrides.clear()

    @pytest.mark.smoke
    async def test_register_user_invalid_token(self, test_client: AsyncClient, override_get_db):
        """Test registering a user with an invalid token returns 403."""
        test_app = test_client._transport.app
        from app.api.v1.endpoints.deps import get_db
        test_app.dependency_overrides[get_db] = override_get_db

        response = await test_client.post(
            "/admin/register",
            json={
                "email": "new@example.com",
                "secret_key": "hashed-secret",
                "role": "user",
            },
            headers={"Authorization": "Bearer bad-token"},
        )

        assert response.status_code == 403

        test_app.dependency_overrides.clear()
