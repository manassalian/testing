from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .api.v1.router import api_router
from contextlib import asynccontextmanager
from .db.db_init import (
    enable_postgresql_extensions,
    create_schema,
    create_dim_bu_table,
    create_dim_date_table,
    create_dim_customer_table,
    create_dim_division_table,
    create_dim_product_table,
    create_dim_geography_table,
    create_fact_subscription_revenue_table,
    create_user_bu_mapping_table,
    create_user_account_table,
    create_fact_customer_product_bu_table,
    create_rf_churn_predictions_table,
    create_subscription_revenue_labeled_table,
    create_mv_subscription_user_base
    
)
import logging
from .config import get_settings

# Configure logging to show INFO level messages
logging.basicConfig(
    level=logging.INFO,
    format='%(levelname)s:%(name)s:%(message)s'
)

settings = get_settings()
try:
    origin_url=settings.FRONTEND_CORS_URL.split(",")
    print("Origin Url",origin_url)
except Exception as e:
    logging.error(f"Origin URL initialization failed: {str(e)}")


async def initialize_database(engine):
    """Initialize all database schemas, types, and tables"""
    logging.info("Starting database initialization...")

    try:
        # Execute initialization functions in the correct order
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
        # await create_mv_subscription_revenue(engine)
        await create_subscription_revenue_labeled_table(engine)
        await create_rf_churn_predictions_table(engine)
        # await create_mv_case_data(engine)
        # await create_mv_subscription_user_base(engine)

        logging.info("Database initialization completed successfully")

    except Exception as e:
        logging.error(f"Database initialization failed: {str(e)}")
        import traceback
        traceback.print_exc()
        raise



# Lifespan context
@asynccontextmanager
async def lifespan(app: FastAPI):
    try:
        from .db.session import engine, dispose_engine
        
        # Skip initialization if SKIP_DB_INIT environment variable is set
        if not settings.SKIP_DB_INIT:
            await initialize_database(engine)
        else:
            logging.info("Skipping database initialization (SKIP_DB_INIT=true)")
            
        yield
        await dispose_engine()
    except Exception as e:
        logging.error(f"Lifespan ERROR: {str(e)}")
        import traceback
        traceback.print_exc()
        raise

app = FastAPI(lifespan=lifespan)


origins = origin_url
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



app.include_router(api_router)

