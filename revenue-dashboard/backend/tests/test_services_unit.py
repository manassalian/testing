"""
Service layer unit tests with mocked repositories.

These tests directly test service functions with mocked repository calls.
"""

import pytest
from unittest.mock import AsyncMock, patch, MagicMock
from sqlalchemy.ext.asyncio import AsyncSession


@pytest.mark.asyncio
class TestDimBUService:
    """Unit tests for DimBU service layer."""

    async def test_get_all_bus(self):
        """Test getting all business units."""
        from app.services.dim_bu import DimBUService
        
        mock_db = AsyncMock(spec=AsyncSession)
        with patch("app.repositories.dim_bu.DimBURepository.get_all_bus") as mock_repo:
            mock_repo.return_value = [
                {"bu_id": "bu-001", "bu_name": "Test BU"}
            ]
            
            result = await DimBUService.get_all_bus(mock_db)
            assert result is not None

    async def test_get_bu_by_id(self):
        """Test getting BU by ID."""
        from app.services.dim_bu import DimBUService
        
        mock_db = AsyncMock(spec=AsyncSession)
        with patch("app.repositories.dim_bu.DimBURepository.get_bu_by_id") as mock_repo:
            mock_repo.return_value = {"bu_id": "bu-001", "bu_name": "Test BU"}
            
            result = await DimBUService.get_bu_by_id(mock_db, "bu-001")
            assert result is not None


@pytest.mark.asyncio
class TestDimCustomerService:
    """Unit tests for Customer service layer."""

    async def test_get_customers_paginated(self):
        """Test getting paginated customers."""
        from app.services.dim_customer import DimCustomerService
        
        mock_db = AsyncMock(spec=AsyncSession)
        with patch("app.repositories.dim_customer.DimCustomerRepository.get_customers_paginated") as mock_repo:
            mock_repo.return_value = {
                "items": [{"customer_name": "Test"}],
                "total": 1
            }
            
            result = await DimCustomerService.get_customers_paginated(mock_db, 0, 50)
            assert result is not None


@pytest.mark.asyncio
class TestDimProductService:
    """Unit tests for Product service layer."""

    async def test_get_products_by_bu(self):
        """Test getting products by BU."""
        from app.services.dim_product import DimProductService
        
        mock_db = AsyncMock(spec=AsyncSession)
        with patch("app.repositories.dim_product.DimProductRepository.get_products_by_bu") as mock_repo:
            mock_repo.return_value = [{"product_name": "Test Product"}]
            
            result = await DimProductService.get_products_by_bu(mock_db, "bu-001")
            assert result is not None

    async def test_get_product_items(self):
        """Test getting product items."""
        from app.services.dim_product import DimProductService
        
        mock_db = AsyncMock(spec=AsyncSession)
        with patch("app.repositories.dim_product.DimProductRepository.get_products_by_key_and_name") as mock_repo:
            # Return MagicMock objects with attributes instead of dicts
            mock_product = MagicMock()
            mock_product.product_name = "Test Product"
            mock_product.product_item_name = "Item 1"
            mock_repo.return_value = [mock_product]
            
            result = await DimProductService.get_product_items(mock_db, "test-product")
            assert result is not None


@pytest.mark.asyncio
class TestDimGeographyService:
    """Unit tests for Geography service layer."""

    async def test_get_all_geographies(self):
        """Test getting all geographies."""
        from app.services.dim_geography import DimGeographyService
        
        mock_db = AsyncMock(spec=AsyncSession)
        with patch("app.repositories.dim_geography.DimGeographyRepository.get_all_geographies") as mock_repo:
            mock_repo.return_value = [{"country_code": "US", "country_name": "United States"}]
            
            result = await DimGeographyService.get_all_geographies(mock_db)
            assert result is not None


@pytest.mark.asyncio
class TestDimDivisionService:
    """Unit tests for Division service layer."""

    async def test_get_all_divisions(self):
        """Test getting all divisions."""
        from app.services.dim_division import DimDivisionService
        
        mock_db = AsyncMock(spec=AsyncSession)
        with patch("app.repositories.dim_division.DimDivisionRepository.get_all_divisions") as mock_repo:
            mock_repo.return_value = [{"div_id": "div-001", "division_name": "Tech"}]
            
            result = await DimDivisionService.get_all_divisions(mock_db)
            assert result is not None


@pytest.mark.asyncio
class TestDimDateService:
    """Unit tests for Date service layer."""

    async def test_get_all_dates(self):
        """Test getting all dates."""
        from app.services.dim_date import DimDateService
        
        mock_db = AsyncMock(spec=AsyncSession)
        with patch("app.repositories.dim_date.DimDateRepository.get_all_dates") as mock_repo:
            mock_repo.return_value = [{"year": 2023, "month": 1}, {"year": 2024, "month": 2}]
            
            result = await DimDateService.get_all_dates(mock_db)
            assert result is not None


@pytest.mark.asyncio
class TestUserService:
    """Unit tests for User service layer."""

    async def test_get_user_by_email(self):
        """Test getting user by email."""
        from app.services.user_account import UserService
        
        mock_db = AsyncMock(spec=AsyncSession)
        with patch("app.repositories.user_account.UserRepository.get_user_by_email") as mock_repo:
            mock_repo.return_value = {"email": "test@example.com"}
            
            result = await UserService.get_user_by_email("test@example.com", mock_db)
            assert result is not None

    async def test_get_bu_by_user_email(self):
        """Test getting BU for user."""
        from app.services.user_account import UserService
        
        mock_db = AsyncMock(spec=AsyncSession)
        with patch("app.repositories.user_account.UserRepository.get_bu_by_user_email") as mock_repo:
            mock_repo.return_value = MagicMock(bu_id="bu-001", bu_name="Test BU")
            
            result = await UserService.get_bu_by_user_email(mock_db, "test@example.com")
            assert result is not None


@pytest.mark.asyncio
class TestFactCustomerProductBUService:
    """Unit tests for Fact Customer Product BU service."""

    async def test_get_distinct_bus(self):
        """Test getting distinct BUs from bridge table."""
        from app.services.bridge_tbl import FactCustomerProductBUService
        
        mock_db = AsyncMock(spec=AsyncSession)
        with patch("app.repositories.bridge_tbl.FactCustomerProductBURepository.get_distinct_bus") as mock_repo:
            mock_repo.return_value = [{"bu_id": "bu-001", "bu_name": "Test BU"}]
            
            result = await FactCustomerProductBUService.get_distinct_bus(mock_db)
            assert result is not None


@pytest.mark.asyncio
class TestChurnMetricService:
    """Unit tests for Churn Metric service."""

    async def test_get_churn_metrics(self):
        """Test getting churn metrics."""
        from app.services.churn_analysis import ChurnMetricService
        
        mock_db = AsyncMock(spec=AsyncSession)
        with patch("app.repositories.churn_analysis.ChurnMetricRepository.get_churn_metrics") as mock_repo:
            # Provide all required fields for ChurnMetricResponse
            mock_repo.return_value = [{
                "churned_customers": 10,
                "active_customers": 90,
                "total_customers": 100,
                "churn_rate_percent": 10.0,
                "active_customer_percent": 90.0
            }]
            
            result = await ChurnMetricService.get_churn_metrics(mock_db, "overall", [], {})
            assert result is not None


@pytest.mark.asyncio
class TestRiskAnalysisService:
    """Unit tests for Risk Analysis service."""

    async def test_get_risk_bucket(self):
        """Test getting risk bucket data."""
        from app.services.risk_analysis import RiskAnalysisService
        
        mock_db = AsyncMock(spec=AsyncSession)
        with patch("app.repositories.risk_analysis.RiskAnalysisRepository.get_risk_bucket") as mock_repo:
            mock_repo.return_value = [{"risk_score_category": "High", "customer_count": 5}]
            
            result = await RiskAnalysisService.get_risk_bucket(mock_db, {})
            assert result is not None


@pytest.mark.asyncio
class TestCaseMetricService:
    """Unit tests for Case Metric service (Support Case)."""

    async def test_get_metric_report(self):
        """Test getting support case metric report."""
        from app.services.support_case import CaseMetricService
        
        mock_db = AsyncMock(spec=AsyncSession)
        with patch("app.repositories.support_case.CaseMetricRepository.get_metric_report") as mock_repo:
            mock_repo.return_value = [{"total_cases": 50, "open_cases": 10}]
            
            result = await CaseMetricService.get_metric_report(mock_db, "overall", None, {})
            assert result is not None

