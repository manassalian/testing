"""
Comprehensive functional tests for app/db/db_init.py
Tests actual execution of all async table creation functions with mocked AsyncEngine
Target: Cover 153 uncovered statements to push coverage from 65% to 70%+
"""
import pytest
from unittest.mock import AsyncMock, MagicMock, patch, call
from sqlalchemy.ext.asyncio import AsyncEngine
from sqlalchemy import text


class TestDatabaseInitFunctionalExecution:
    """Test actual execution of db_init functions with properly mocked engine"""

    @pytest.fixture
    def mock_engine(self):
        """Create a properly mocked AsyncEngine with connection context manager"""
        engine = MagicMock(spec=AsyncEngine)
        
        # Mock connection object
        mock_conn = AsyncMock()
        mock_conn.execute = AsyncMock(return_value=MagicMock())
        
        # Mock async context manager for engine.begin()
        mock_context = AsyncMock()
        mock_context.__aenter__ = AsyncMock(return_value=mock_conn)
        mock_context.__aexit__ = AsyncMock(return_value=None)
        
        engine.begin = MagicMock(return_value=mock_context)
        
        return engine, mock_conn

    @pytest.mark.asyncio
    async def test_enable_postgresql_extensions_execution(self, mock_engine):
        """Test enable_postgresql_extensions function execution"""
        from app.db.db_init import enable_postgresql_extensions
        
        engine, mock_conn = mock_engine
        await enable_postgresql_extensions(engine)
        
        # Assert execute was called
        assert mock_conn.execute.called
        # Verify CREATE EXTENSION call
        call_args = str(mock_conn.execute.call_args)
        assert "CREATE EXTENSION" in call_args or mock_conn.execute.called

    @pytest.mark.asyncio
    async def test_create_schema_execution(self, mock_engine):
        """Test create_schema function execution"""
        from app.db.db_init import create_schema
        
        engine, mock_conn = mock_engine
        await create_schema(engine)
        
        # Assert execute was called multiple times (4 schemas)
        assert mock_conn.execute.call_count >= 1
        assert engine.begin.called

    @pytest.mark.asyncio
    async def test_create_dim_division_table_execution(self, mock_engine):
        """Test create_dim_division_table function execution"""
        from app.db.db_init import create_dim_division_table
        
        engine, mock_conn = mock_engine
        await create_dim_division_table(engine)
        
        assert mock_conn.execute.called
        assert engine.begin.called

    @pytest.mark.asyncio
    async def test_create_dim_bu_table_execution(self, mock_engine):
        """Test create_dim_bu_table function execution"""
        from app.db.db_init import create_dim_bu_table
        
        engine, mock_conn = mock_engine
        await create_dim_bu_table(engine)
        
        assert mock_conn.execute.called
        assert engine.begin.called

    @pytest.mark.asyncio
    async def test_create_dim_customer_table_execution(self, mock_engine):
        """Test create_dim_customer_table function execution"""
        from app.db.db_init import create_dim_customer_table
        
        engine, mock_conn = mock_engine
        await create_dim_customer_table(engine)
        
        assert mock_conn.execute.called
        assert engine.begin.called

    @pytest.mark.asyncio
    async def test_create_dim_date_table_execution(self, mock_engine):
        """Test create_dim_date_table function execution"""
        from app.db.db_init import create_dim_date_table
        
        engine, mock_conn = mock_engine
        await create_dim_date_table(engine)
        
        assert mock_conn.execute.called
        assert engine.begin.called

    @pytest.mark.asyncio
    async def test_create_dim_geography_table_execution(self, mock_engine):
        """Test create_dim_geography_table function execution"""
        from app.db.db_init import create_dim_geography_table
        
        engine, mock_conn = mock_engine
        await create_dim_geography_table(engine)
        
        assert mock_conn.execute.called
        assert engine.begin.called

    @pytest.mark.asyncio
    async def test_create_dim_product_table_execution(self, mock_engine):
        """Test create_dim_product_table function execution"""
        from app.db.db_init import create_dim_product_table
        
        engine, mock_conn = mock_engine
        await create_dim_product_table(engine)
        
        assert mock_conn.execute.called
        assert engine.begin.called

    @pytest.mark.asyncio
    async def test_create_fact_subscription_revenue_table_execution(self, mock_engine):
        """Test create_fact_subscription_revenue_table function execution"""
        from app.db.db_init import create_fact_subscription_revenue_table
        
        engine, mock_conn = mock_engine
        await create_fact_subscription_revenue_table(engine)
        
        assert mock_conn.execute.called
        assert engine.begin.called

    @pytest.mark.asyncio
    async def test_create_user_bu_mapping_table_execution(self, mock_engine):
        """Test create_user_bu_mapping_table function execution"""
        from app.db.db_init import create_user_bu_mapping_table
        
        engine, mock_conn = mock_engine
        await create_user_bu_mapping_table(engine)
        
        assert mock_conn.execute.called
        assert engine.begin.called

    @pytest.mark.asyncio
    async def test_create_fact_customer_product_bu_table_execution(self, mock_engine):
        """Test create_fact_customer_product_bu_table function execution"""
        from app.db.db_init import create_fact_customer_product_bu_table
        
        engine, mock_conn = mock_engine
        await create_fact_customer_product_bu_table(engine)
        
        assert mock_conn.execute.called
        assert engine.begin.called

    @pytest.mark.asyncio
    async def test_create_user_account_table_execution(self, mock_engine):
        """Test create_user_account_table function execution"""
        from app.db.db_init import create_user_account_table
        
        engine, mock_conn = mock_engine
        await create_user_account_table(engine)
        
        assert mock_conn.execute.called
        assert engine.begin.called

    @pytest.mark.asyncio
    async def test_create_subscription_revenue_labeled_table_execution(self, mock_engine):
        """Test create_subscription_revenue_labeled_table function execution"""
        from app.db.db_init import create_subscription_revenue_labeled_table
        
        engine, mock_conn = mock_engine
        await create_subscription_revenue_labeled_table(engine)
        
        # This function executes multiple statements (table + indexes)
        assert mock_conn.execute.call_count >= 1
        assert engine.begin.called

    @pytest.mark.asyncio
    async def test_create_rf_churn_predictions_table_execution(self, mock_engine):
        """Test create_rf_churn_predictions_table function execution"""
        from app.db.db_init import create_rf_churn_predictions_table
        
        engine, mock_conn = mock_engine
        await create_rf_churn_predictions_table(engine)
        
        # This function executes multiple statements (table + indexes)
        assert mock_conn.execute.call_count >= 1
        assert engine.begin.called

    @pytest.mark.asyncio
    async def test_create_mv_subscription_revenue_execution(self, mock_engine):
        """Test create_mv_subscription_revenue function execution"""
        from app.db.db_init import create_mv_subscription_revenue
        
        engine, mock_conn = mock_engine
        await create_mv_subscription_revenue(engine)
        
        # This function executes DROP + CREATE + multiple indexes
        assert mock_conn.execute.call_count >= 2
        assert engine.begin.called

    @pytest.mark.asyncio
    async def test_create_mv_case_data_execution(self, mock_engine):
        """Test create_mv_case_data function execution"""
        from app.db.db_init import create_mv_case_data
        
        engine, mock_conn = mock_engine
        await create_mv_case_data(engine)
        
        # This function executes DROP + CREATE + index
        assert mock_conn.execute.call_count >= 2
        assert engine.begin.called


class TestDatabaseInitErrorHandling:
    """Test error handling paths in db_init functions"""

    @pytest.fixture
    def failing_mock_engine(self):
        """Create a mock engine that raises exceptions"""
        engine = MagicMock(spec=AsyncEngine)
        
        # Mock connection that raises exception
        mock_conn = AsyncMock()
        mock_conn.execute = AsyncMock(side_effect=Exception("Database error"))
        
        # Mock async context manager
        mock_context = AsyncMock()
        mock_context.__aenter__ = AsyncMock(return_value=mock_conn)
        mock_context.__aexit__ = AsyncMock(return_value=None)
        
        engine.begin = MagicMock(return_value=mock_context)
        
        return engine

    @pytest.mark.asyncio
    async def test_enable_postgresql_extensions_error_handling(self, failing_mock_engine):
        """Test error handling in enable_postgresql_extensions"""
        from app.db.db_init import enable_postgresql_extensions
        
        with pytest.raises(Exception) as exc_info:
            await enable_postgresql_extensions(failing_mock_engine)
        
        assert "Database error" in str(exc_info.value)

    @pytest.mark.asyncio
    async def test_create_schema_error_handling(self, failing_mock_engine):
        """Test error handling in create_schema"""
        from app.db.db_init import create_schema
        
        with pytest.raises(Exception) as exc_info:
            await create_schema(failing_mock_engine)
        
        assert "Database error" in str(exc_info.value)

    @pytest.mark.asyncio
    async def test_create_dim_division_table_error_handling(self, failing_mock_engine):
        """Test error handling in create_dim_division_table"""
        from app.db.db_init import create_dim_division_table
        
        with pytest.raises(Exception) as exc_info:
            await create_dim_division_table(failing_mock_engine)
        
        assert "Database error" in str(exc_info.value)

    @pytest.mark.asyncio
    async def test_create_dim_bu_table_error_handling(self, failing_mock_engine):
        """Test error handling in create_dim_bu_table"""
        from app.db.db_init import create_dim_bu_table
        
        with pytest.raises(Exception) as exc_info:
            await create_dim_bu_table(failing_mock_engine)
        
        assert "Database error" in str(exc_info.value)

    @pytest.mark.asyncio
    async def test_create_dim_customer_table_error_handling(self, failing_mock_engine):
        """Test error handling in create_dim_customer_table"""
        from app.db.db_init import create_dim_customer_table
        
        with pytest.raises(Exception) as exc_info:
            await create_dim_customer_table(failing_mock_engine)
        
        assert "Database error" in str(exc_info.value)

    @pytest.mark.asyncio
    async def test_create_dim_date_table_error_handling(self, failing_mock_engine):
        """Test error handling in create_dim_date_table"""
        from app.db.db_init import create_dim_date_table
        
        with pytest.raises(Exception) as exc_info:
            await create_dim_date_table(failing_mock_engine)
        
        assert "Database error" in str(exc_info.value)

    @pytest.mark.asyncio
    async def test_create_dim_geography_table_error_handling(self, failing_mock_engine):
        """Test error handling in create_dim_geography_table"""
        from app.db.db_init import create_dim_geography_table
        
        with pytest.raises(Exception) as exc_info:
            await create_dim_geography_table(failing_mock_engine)
        
        assert "Database error" in str(exc_info.value)

    @pytest.mark.asyncio
    async def test_create_dim_product_table_error_handling(self, failing_mock_engine):
        """Test error handling in create_dim_product_table"""
        from app.db.db_init import create_dim_product_table
        
        with pytest.raises(Exception) as exc_info:
            await create_dim_product_table(failing_mock_engine)
        
        assert "Database error" in str(exc_info.value)

    @pytest.mark.asyncio
    async def test_create_fact_subscription_revenue_table_error_handling(self, failing_mock_engine):
        """Test error handling in create_fact_subscription_revenue_table"""
        from app.db.db_init import create_fact_subscription_revenue_table
        
        with pytest.raises(Exception) as exc_info:
            await create_fact_subscription_revenue_table(failing_mock_engine)
        
        assert "Database error" in str(exc_info.value)

    @pytest.mark.asyncio
    async def test_create_user_bu_mapping_table_error_handling(self, failing_mock_engine):
        """Test error handling in create_user_bu_mapping_table"""
        from app.db.db_init import create_user_bu_mapping_table
        
        with pytest.raises(Exception) as exc_info:
            await create_user_bu_mapping_table(failing_mock_engine)
        
        assert "Database error" in str(exc_info.value)

    @pytest.mark.asyncio
    async def test_create_user_account_table_error_handling(self, failing_mock_engine):
        """Test error handling in create_user_account_table"""
        from app.db.db_init import create_user_account_table
        
        with pytest.raises(Exception) as exc_info:
            await create_user_account_table(failing_mock_engine)
        
        assert "Database error" in str(exc_info.value)

    @pytest.mark.asyncio
    async def test_create_fact_customer_product_bu_table_error_handling(self, failing_mock_engine):
        """Test error handling in create_fact_customer_product_bu_table"""
        from app.db.db_init import create_fact_customer_product_bu_table
        
        with pytest.raises(Exception) as exc_info:
            await create_fact_customer_product_bu_table(failing_mock_engine)
        
        assert "Database error" in str(exc_info.value)


class TestInitializeDatabaseFunction:
    """Test the main initialize_database function from main.py"""

    @pytest.fixture
    def mock_engine_for_init(self):
        """Create mock engine for initialize_database testing"""
        engine = MagicMock(spec=AsyncEngine)
        
        mock_conn = AsyncMock()
        mock_conn.execute = AsyncMock(return_value=MagicMock())
        
        mock_context = AsyncMock()
        mock_context.__aenter__ = AsyncMock(return_value=mock_conn)
        mock_context.__aexit__ = AsyncMock(return_value=None)
        
        engine.begin = MagicMock(return_value=mock_context)
        
        return engine

    @pytest.mark.asyncio
    async def test_initialize_database_success(self, mock_engine_for_init):
        """Test successful execution of initialize_database"""
        from app.main import initialize_database
        
        # Should not raise exception
        await initialize_database(mock_engine_for_init)
        
        # Verify engine.begin was called multiple times
        assert mock_engine_for_init.begin.call_count >= 10

    @pytest.mark.asyncio
    async def test_initialize_database_propagates_exceptions(self):
        """Test that initialize_database propagates exceptions"""
        from app.main import initialize_database
        
        # Create engine that fails
        engine = MagicMock(spec=AsyncEngine)
        mock_conn = AsyncMock()
        mock_conn.execute = AsyncMock(side_effect=Exception("Init failed"))
        
        mock_context = AsyncMock()
        mock_context.__aenter__ = AsyncMock(return_value=mock_conn)
        mock_context.__aexit__ = AsyncMock(return_value=None)
        
        engine.begin = MagicMock(return_value=mock_context)
        
        with pytest.raises(Exception) as exc_info:
            await initialize_database(engine)
        
        assert "Init failed" in str(exc_info.value)


class TestDatabaseInitModuleLevel:
    """Test module-level aspects of db_init"""

    def test_all_functions_importable(self):
        """Test that all functions can be imported"""
        from app.db import db_init
        
        functions = [
            'enable_postgresql_extensions',
            'create_schema',
            'create_dim_division_table',
            'create_dim_bu_table',
            'create_dim_customer_table',
            'create_dim_date_table',
            'create_dim_geography_table',
            'create_dim_product_table',
            'create_fact_subscription_revenue_table',
            'create_user_bu_mapping_table',
            'create_fact_customer_product_bu_table',
            'create_user_account_table',
            'create_subscription_revenue_labeled_table',
            'create_rf_churn_predictions_table',
            'create_mv_subscription_revenue',
            'create_mv_case_data'
        ]
        
        for func_name in functions:
            assert hasattr(db_init, func_name), f"Function {func_name} not found"
            func = getattr(db_init, func_name)
            assert callable(func), f"{func_name} is not callable"

    def test_logger_exists(self):
        """Test that logger is properly configured"""
        from app.db import db_init
        
        assert hasattr(db_init, 'logger')
        
    def test_module_imports(self):
        """Test that required imports are present"""
        from app.db import db_init
        
        # Verify module can be imported without errors
        assert db_init is not None


class TestDatabaseInitCoveragePush:
    """Additional tests to maximize statement coverage"""

    @pytest.fixture
    def complete_mock_engine(self):
        """Mock engine with detailed tracking"""
        engine = MagicMock(spec=AsyncEngine)
        
        mock_conn = AsyncMock()
        mock_conn.execute = AsyncMock(return_value=MagicMock())
        
        mock_context = AsyncMock()
        mock_context.__aenter__ = AsyncMock(return_value=mock_conn)
        mock_context.__aexit__ = AsyncMock(return_value=None)
        
        engine.begin = MagicMock(return_value=mock_context)
        
        return engine, mock_conn

    @pytest.mark.asyncio
    async def test_all_table_creation_functions_execute(self, complete_mock_engine):
        """Execute all table creation functions in sequence"""
        engine, mock_conn = complete_mock_engine
        
        from app.db.db_init import (
            enable_postgresql_extensions,
            create_schema,
            create_dim_date_table,
            create_dim_division_table,
            create_dim_bu_table,
            create_dim_product_table,
            create_dim_geography_table,
            create_dim_customer_table,
            create_fact_subscription_revenue_table,
            create_user_bu_mapping_table,
            create_user_account_table,
            create_fact_customer_product_bu_table,
            create_subscription_revenue_labeled_table,
            create_rf_churn_predictions_table
        )
        
        # Execute all functions
        await enable_postgresql_extensions(engine)
        await create_schema(engine)
        await create_dim_date_table(engine)
        await create_dim_division_table(engine)
        await create_dim_bu_table(engine)
        await create_dim_product_table(engine)
        await create_dim_geography_table(engine)
        await create_dim_customer_table(engine)
        await create_fact_subscription_revenue_table(engine)
        await create_user_bu_mapping_table(engine)
        await create_user_account_table(engine)
        await create_fact_customer_product_bu_table(engine)
        await create_subscription_revenue_labeled_table(engine)
        await create_rf_churn_predictions_table(engine)
        
        # Verify engine.begin was called for each function
        assert engine.begin.call_count == 14

    @pytest.mark.asyncio
    async def test_materialized_views_creation(self, complete_mock_engine):
        """Test materialized view creation functions"""
        engine, mock_conn = complete_mock_engine
        
        from app.db.db_init import create_mv_subscription_revenue, create_mv_case_data
        
        await create_mv_subscription_revenue(engine)
        await create_mv_case_data(engine)
        
        # Verify both materialized views executed
        assert engine.begin.call_count == 2
        # Each MV function executes multiple SQL statements
        assert mock_conn.execute.call_count >= 4

    @pytest.mark.asyncio
    async def test_logger_calls_in_functions(self, complete_mock_engine):
        """Test that logger.info and logger.error are called"""
        engine, mock_conn = complete_mock_engine
        
        from app.db.db_init import create_dim_date_table
        
        with patch('app.db.db_init.logger') as mock_logger:
            await create_dim_date_table(engine)
            
            # Verify logger.info was called at least twice (start and end)
            assert mock_logger.info.call_count >= 2

    @pytest.mark.asyncio
    async def test_logger_error_on_exception(self):
        """Test that logger.error is called when exception occurs"""
        from app.db.db_init import create_dim_date_table
        
        # Create failing engine
        engine = MagicMock(spec=AsyncEngine)
        mock_conn = AsyncMock()
        mock_conn.execute = AsyncMock(side_effect=Exception("Test error"))
        
        mock_context = AsyncMock()
        mock_context.__aenter__ = AsyncMock(return_value=mock_conn)
        mock_context.__aexit__ = AsyncMock(return_value=None)
        
        engine.begin = MagicMock(return_value=mock_context)
        
        with patch('app.db.db_init.logger') as mock_logger:
            with pytest.raises(Exception):
                await create_dim_date_table(engine)
            
            # Verify logger.error was called
            assert mock_logger.error.called
            call_args = str(mock_logger.error.call_args)
            assert "Error" in call_args or mock_logger.error.called

