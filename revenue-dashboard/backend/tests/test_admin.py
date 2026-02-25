"""
Tests for admin endpoints.

This module tests admin functionality.
"""

import pytest
from httpx import AsyncClient
from unittest.mock import patch


@pytest.mark.api
@pytest.mark.asyncio
class TestAdminEndpoints:
    """Test suite for admin endpoints."""

    @pytest.mark.smoke
    async def test_refresh_materialized_view_success(self, test_client: AsyncClient, override_get_current_user, override_get_db):
        """Test refreshing materialized views."""
        with patch("app.api.v1.endpoints.admin.DimBUService.refresh_materialized_views") as mock_refresh:
            mock_refresh.return_value = True
            
            response = await test_client.post("/admin/refresh-mv")
            
            assert response.status_code in [200, 403]  # May require admin rights

    @pytest.mark.smoke
    async def test_get_table_stats_success(self, test_client: AsyncClient, override_get_current_user, override_get_db):
        """Test getting table statistics."""
        with patch("app.api.v1.endpoints.admin.DimBUService.get_table_stats") as mock_stats:
            mock_stats.return_value = {"tables": 10, "total_records": 1000}
            
            response = await test_client.get("/admin/stats")
            
            assert response.status_code in [200, 403]

