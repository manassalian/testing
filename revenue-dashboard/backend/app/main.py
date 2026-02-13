from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .api.v1.router import api_router
from contextlib import asynccontextmanager
from .db.session import db
from .db.db_init import (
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
    create_mv_subscription_revenue,
    create_subscription_revenue_labeled_table,
    create_mv_case_data
)
import logging
from .config import get_settings

settings = get_settings()
try:
    origin_url=settings.FRONTEND_CORS_URL.split(",")
    print("Origin Url",origin_url)
except Exception as e:
    logging.error(f"Origin URL initialization failed: {str(e)}")


async def initialize_database():
    """Initialize all database schemas, types, and tables"""
    logging.info("Starting database initialization...")

    # Use async for loop since db.get_session() is an async generator
    async for session in db.get_session():
        try:
            # Execute initialization functions in the correct order
            await create_schema(session)
            await create_dim_date_table(session);
            await create_dim_division_table(session)
            await create_dim_bu_table(session)
            await create_dim_product_table(session)
            await create_dim_geography_table(session)
            await create_dim_customer_table(session)
            await create_fact_subscription_revenue_table(session)
            await create_user_bu_mapping_table(session)
            await create_user_account_table(session)
            await create_fact_customer_product_bu_table(session)
            await create_mv_subscription_revenue(session)
            await create_subscription_revenue_labeled_table(session)
            await create_mv_case_data(session)

            logging.info("Database initialization completed successfully")
            break  # Exit after successful initialization

        except Exception as e:
            logging.error(f"Database initialization failed: {str(e)}")
            # Optionally raise to prevent app startup on DB init failure
            # raise e
            break



# Lifespan context
@asynccontextmanager
async def lifespan(app: FastAPI):
    await db.setup()
    await initialize_database()
    yield
    await db.dispose()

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

