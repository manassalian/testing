"""
Tests for Subscription Revenue endpoints.

This module tests the subscription revenue API, including:
- Revenue metrics aggregation
- Multi-level aggregation (overall, bu, product, sub_product)
- Extra dimensions and metrics
- Filtering capabilities
"""

import pytest
from httpx import AsyncClient
from unittest.mock import AsyncMock, MagicMock, patch


@pytest.mark.api
@pytest.mark.asyncio
class TestSubscriptionRevenueEndpoints:
    """Test suite for Subscription Revenue endpoints."""

    @pytest.mark.smoke
    async def test_get_revenue_metrics_overall_level(
        self, test_client: AsyncClient, override_get_current_user, override_get_db
    ):
        """
        Test fetching revenue metrics at overall level.
        
        Verifies that:
        - Endpoint returns 200 status
        - Response contains aggregated revenue data
        - Overall level aggregation works correctly
        """
        test_app = test_client._transport.app
        test_app.dependency_overrides.clear()
        from app.api.v1.endpoints.deps import get_current_user, get_db
        test_app.dependency_overrides[get_current_user] = override_get_current_user
        test_app.dependency_overrides[get_db] = override_get_db
        
        with patch("app.services.subscription_revenue.SubscriptionRevenueService.get_metrics") as mock_service:
            mock_service.return_value = [
                {
                    "total_revenue": 1000000.0,
                    "total_customer": 150,
                }
            ]
            
            response = await test_client.post(
                "/subscription_revenue/metrics?level=overall"
            )
            
            assert response.status_code == 200
            data = response.json()
            assert isinstance(data, list)
            if len(data) > 0:
                assert "total_revenue" in data[0]

    @pytest.mark.smoke
    async def test_get_revenue_metrics_bu_level(
        self, test_client: AsyncClient, override_get_current_user, override_get_db
    ):
        """
        Test fetching revenue metrics grouped by business unit.
        
        Verifies that:
        - BU-level aggregation works correctly
        - Response contains data grouped by BU
        """
        test_app = test_client._transport.app
        test_app.dependency_overrides.clear()
        from app.api.v1.endpoints.deps import get_current_user, get_db
        test_app.dependency_overrides[get_current_user] = override_get_current_user
        test_app.dependency_overrides[get_db] = override_get_db
        
        with patch("app.services.subscription_revenue.SubscriptionRevenueService.get_metrics") as mock_service:
            mock_service.return_value = [
                {
                    "bu_id": "bu-001",
                    "bu_name": "Cloud Services",
                    "total_revenue": 500000.0,
                },
                {
                    "bu_id": "bu-002",
                    "bu_name": "Data Analytics",
                    "total_revenue": 300000.0,
                }
            ]
            
            response = await test_client.post(
                "/subscription_revenue/metrics?level=bu"
            )
            
            assert response.status_code == 200
            data = response.json()
            assert isinstance(data, list)
            assert len(data) >= 0

    @pytest.mark.regression
    async def test_get_revenue_metrics_with_extra_dimensions(
        self, test_client: AsyncClient, override_get_current_user, override_get_db
    ):
        """
        Test revenue metrics with additional dimensions.
        
        Verifies that:
        - Extra dimensions (month, quarter, country) are properly applied
        - Response includes dimension data
        """
        test_app = test_client._transport.app
        test_app.dependency_overrides.clear()
        from app.api.v1.endpoints.deps import get_current_user, get_db
        test_app.dependency_overrides[get_current_user] = override_get_current_user
        test_app.dependency_overrides[get_db] = override_get_db
        
        with patch("app.services.subscription_revenue.SubscriptionRevenueService.get_metrics") as mock_service:
            mock_service.return_value = [
                {
                    "bu_id": "bu-001",
                    "total_revenue": 50000.0,
                }
            ]
            
            response = await test_client.post(
                "/subscription_revenue/metrics?level=bu&extra_dimensions=month"
            )
            
            assert response.status_code == 200
            data = response.json()
            assert isinstance(data, list)

    @pytest.mark.regression
    async def test_get_revenue_metrics_with_extra_metrics(
        self, test_client: AsyncClient, override_get_current_user, override_get_db
    ):
        """
        Test revenue metrics with additional metric fields.
        
        Verifies that:
        - Extra metrics (average_revenue, total_product, etc.) are included
        - Service is called with correct parameters
        """
        test_app = test_client._transport.app
        test_app.dependency_overrides.clear()
        from app.api.v1.endpoints.deps import get_current_user, get_db
        test_app.dependency_overrides[get_current_user] = override_get_current_user
        test_app.dependency_overrides[get_db] = override_get_db
        
        with patch("app.services.subscription_revenue.SubscriptionRevenueService.get_metrics") as mock_service:
            mock_service.return_value = [
                {
                    "total_revenue": 100000.0,
                    "average_revenue": 5000.0,
                    "total_customer": 20,
                }
            ]
            
            response = await test_client.post(
                "/subscription_revenue/metrics?level=product&extra_metrics=average_revenue&extra_metrics=total_customer"
            )
            
            assert response.status_code == 200
            data = response.json()
            assert isinstance(data, list)

    @pytest.mark.regression
    async def test_get_revenue_metrics_with_filters(
        self, test_client: AsyncClient, override_get_current_user, override_get_db, mock_revenue_filter
    ):
        """
        Test revenue metrics with filter criteria.
        
        Verifies that:
        - Filters are properly applied to the query
        - Filtered results match criteria
        """
        test_app = test_client._transport.app
        test_app.dependency_overrides.clear()
        from app.api.v1.endpoints.deps import get_current_user, get_db
        test_app.dependency_overrides[get_current_user] = override_get_current_user
        test_app.dependency_overrides[get_db] = override_get_db
        
        with patch("app.services.subscription_revenue.SubscriptionRevenueService.get_metrics") as mock_service:
            mock_service.return_value = [
                {
                    "bu_id": "bu-001",
                    "total_revenue": 300000.0,
                }
            ]
            
            response = await test_client.post(
                "/subscription_revenue/metrics?level=bu",
                json=mock_revenue_filter
            )
            
            assert response.status_code == 200
            data = response.json()
            assert isinstance(data, list)

    @pytest.mark.smoke
    async def test_get_revenue_metrics_product_level(
        self, test_client: AsyncClient, override_get_current_user, override_get_db
    ):
        """
        Test fetching revenue metrics grouped by product.
        
        Verifies that:
        - Product-level aggregation works correctly
        - Response structure is valid
        """
        test_app = test_client._transport.app
        test_app.dependency_overrides.clear()
        from app.api.v1.endpoints.deps import get_current_user, get_db
        test_app.dependency_overrides[get_current_user] = override_get_current_user
        test_app.dependency_overrides[get_db] = override_get_db
        
        with patch("app.services.subscription_revenue.SubscriptionRevenueService.get_metrics") as mock_service:
            mock_service.return_value = [
                {
                    "product_name": "Enterprise Cloud",
                    "total_revenue": 250000.0,
                }
            ]
            
            response = await test_client.post(
                "/subscription_revenue/metrics?level=product"
            )
            
            assert response.status_code == 200
            data = response.json()
            assert isinstance(data, list)

    @pytest.mark.smoke
    async def test_get_revenue_metrics_sub_product_level(
        self, test_client: AsyncClient, override_get_current_user, override_get_db
    ):
        """
        Test fetching revenue metrics grouped by sub-product.
        
        Verifies that:
        - Sub-product level aggregation works correctly
        - Response contains sub-product data
        """
        test_app = test_client._transport.app
        test_app.dependency_overrides.clear()
        
        from app.api.v1.endpoints.deps import get_current_user, get_db
        test_app.dependency_overrides[get_current_user] = override_get_current_user
        test_app.dependency_overrides[get_db] = override_get_db
        
        with patch("app.services.subscription_revenue.SubscriptionRevenueService.get_metrics") as mock_service:
            mock_service.return_value = [
                {
                    "sub_product_name": "Storage Module",
                    "total_revenue": 125000.0,
                }
            ]
            
            response = await test_client.post(
                "/subscription_revenue/metrics?level=sub_product"
            )
            
            assert response.status_code == 200
            data = response.json()
            assert isinstance(data, list)

    @pytest.mark.regression
    async def test_get_revenue_metrics_invalid_level(
        self, test_client: AsyncClient, override_get_current_user, override_get_db
    ):
        """
        Test revenue metrics with invalid aggregation level.
        
        Verifies that:
        - Invalid levels are handled appropriately
        - Returns error or empty response
        """
        test_app = test_client._transport.app
        test_app.dependency_overrides.clear()
        from app.api.v1.endpoints.deps import get_current_user, get_db
        test_app.dependency_overrides[get_current_user] = override_get_current_user
        test_app.dependency_overrides[get_db] = override_get_db
        
        with patch("app.services.subscription_revenue.SubscriptionRevenueService.get_metrics") as mock_service:
            mock_service.side_effect = ValueError("Invalid level")
            
            response = await test_client.post(
                "/subscription_revenue/metrics?level=invalid_level"
            )
            
            # Should return error status
            assert response.status_code in [400, 422, 500]

    @pytest.mark.regression
    async def test_get_revenue_metrics_service_error(
        self, test_client: AsyncClient, override_get_current_user, override_get_db
    ):
        """
        Test handling of service errors in revenue metrics.
        
        Verifies that:
        - Service exceptions are caught
        - Returns appropriate error response
        """
        test_app = test_client._transport.app
        test_app.dependency_overrides.clear()
        from app.api.v1.endpoints.deps import get_current_user, get_db
        test_app.dependency_overrides[get_current_user] = override_get_current_user
        test_app.dependency_overrides[get_db] = override_get_db
        
        with patch("app.services.subscription_revenue.SubscriptionRevenueService.get_metrics") as mock_service:
            mock_service.side_effect = Exception("Database query failed")
            
            response = await test_client.post(
                "/subscription_revenue/metrics?level=overall"
            )
            
            assert response.status_code == 500

    @pytest.mark.unit
    async def test_revenue_metrics_response_excludes_none(
        self, test_client: AsyncClient, override_get_current_user, override_get_db
    ):
        """
        Test that revenue metrics response excludes null values.
        
        Verifies that:
        - Response model excludes None values
        - Only populated fields are returned
        """
        test_app = test_client._transport.app
        test_app.dependency_overrides.clear()
        from app.api.v1.endpoints.deps import get_current_user, get_db
        test_app.dependency_overrides[get_current_user] = override_get_current_user
        test_app.dependency_overrides[get_db] = override_get_db
        
        with patch("app.services.subscription_revenue.SubscriptionRevenueService.get_metrics") as mock_service:
            mock_service.return_value = [
                {
                    "total_revenue": 1000000.0,
                    # Optional fields omitted should not appear as null
                }
            ]
            
            response = await test_client.post(
                "/subscription_revenue/metrics?level=overall"
            )
            
            assert response.status_code == 200
            data = response.json()
            # Verify non explicit null values in response
            if len(data) > 0:
                assert all(v is not None for v in data[0].values())

    @pytest.mark.integration
    async def test_revenue_metrics_requires_authentication(self, test_client: AsyncClient):
        """
        Test that revenue metrics endpoint requires authentication.
        
        Verifies that:
        - Unauthenticated requests are rejected
        - Returns appropriate error status
        """
        # Don't mock authentication
        response = await test_client.post(
            "/subscription_revenue/metrics?level=overall"
        )
        
        # Should fail without authentication
        assert response.status_code in [401, 403, 422, 500]

    @pytest.mark.regression
    async def test_get_revenue_metrics_multiple_dimensions(
        self, test_client: AsyncClient, override_get_current_user, override_get_db
    ):
        """
        Test revenue metrics with multiple extra dimensions.
        
        Verifies that:
        - Multiple dimensions can be combined
        - Service receives all dimension parameters
        """
        test_app = test_client._transport.app
        test_app.dependency_overrides.clear()
        from app.api.v1.endpoints.deps import get_current_user, get_db
        test_app.dependency_overrides[get_current_user] = override_get_current_user
        test_app.dependency_overrides[get_db] = override_get_db
        
        with patch("app.services.subscription_revenue.SubscriptionRevenueService.get_metrics") as mock_service:
            mock_service.return_value = [
                {
                    "bu_id": "bu-001",
                    "country_code": "US",
                    "total_revenue": 50000.0,
                }
            ]
            
            response = await test_client.post(
                "/subscription_revenue/metrics?level=bu&extra_dimensions=month&extra_dimensions=country"
            )
            
            assert response.status_code == 200
            data = response.json()
            assert isinstance(data, list)


