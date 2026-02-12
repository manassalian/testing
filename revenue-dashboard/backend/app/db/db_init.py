import logging
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text


async def create_schema(db: AsyncSession):
    try:
        logging.info("Creating Schema")

        await db.execute(text("CREATE SCHEMA IF NOT EXISTS raw_layer;"))
        await db.execute(text("CREATE SCHEMA IF NOT EXISTS churn_analytics;"))
        await db.execute(text("CREATE SCHEMA IF NOT EXISTS user_info;"))

        await db.commit()

        logging.info("Schema created or already existing")

    except Exception as e:
        logging.error("Error Creating Schema: %s", str(e))
        await db.rollback()

async def create_dim_bu_table(db: AsyncSession):
    try:
        logging.info("dim_bu Table Creation In Progress")
        await db.execute(text("""
            CREATE TABLE IF NOT EXISTS churn_analytics.dim_bu (
                bu_id VARCHAR(50) PRIMARY KEY,
                div_id VARCHAR(50) NOT NULL,
                bu_name VARCHAR(255) NOT NULL,
                CONSTRAINT fk_div
                    FOREIGN KEY(div_id) 
                    REFERENCES churn_analytics.dim_division(div_id)
            );
        """))
        await db.commit()
        logging.info("dim_bu Table Created Or Already Exists")

    except Exception as e:
        logging.error("Error Creating dim_bu Table: %s", str(e))
        await db.rollback()

async def create_dim_customer_table(db: AsyncSession):
    try:
        logging.info("dim_customer Table Creation In Progress")
        await db.execute(text("""
            CREATE TABLE IF NOT EXISTS churn_analytics.dim_customer (
                customer_key UUID PRIMARY KEY,
                customer TEXT NULL,
                customer_name TEXT NULL,
                country_code TEXT NULL,
                is_active BOOLEAN NULL
            );
        """))
        await db.commit()
        logging.info("dim_customer Table Created Or Already Exists")

    except Exception as e:
        logging.error("Error Creating dim_customer Table: %s", str(e))
        await db.rollback()

async def create_dim_division_table(db: AsyncSession):
    try:
        logging.info("dim_division Table Creation In Progress")
        await db.execute(text("""
            CREATE TABLE IF NOT EXISTS churn_analytics.dim_division (
                div_id VARCHAR(50) PRIMARY KEY,
                division_name VARCHAR(255) NOT NULL
            );
        """))
        await db.commit()
        logging.info("dim_division Table Created Or Already Exists")

    except Exception as e:
        logging.error("Error Creating dim_division Table: %s", str(e))
        await db.rollback()
async def create_dim_date_table(db: AsyncSession):
    try:
        logging.info("dim_date Table Creation In Progress")
        await db.execute(text("""
            CREATE TABLE IF NOT EXISTS churn_analytics.dim_date (
                date_key INT4 NOT NULL,
                "year" INT4 NULL,
                "month" INT4 NULL,
                quarter INT4 NULL,
                CONSTRAINT dim_date_pkey PRIMARY KEY (date_key)
            );
        """))
        await db.commit()
        logging.info("dim_date Table Created Or Already Exists")

    except Exception as e:
        logging.error("Error Creating dim_date Table: %s", str(e))
        await db.rollback()

async def create_dim_geography_table(db: AsyncSession):
    try:
        logging.info("dim_geography Table Creation In Progress")
        await db.execute(text("""
            CREATE TABLE IF NOT EXISTS churn_analytics.dim_geography (
                country_code TEXT NOT NULL,
                country TEXT NULL,
                CONSTRAINT dim_geography_pkey PRIMARY KEY (country_code)
            );
        """))
        await db.commit()
        logging.info("dim_geography Table Created Or Already Exists")

    except Exception as e:
        logging.error("Error Creating dim_geography Table: %s", str(e))
        await db.rollback()

async def create_dim_product_table(db: AsyncSession):
    try:
        logging.info("dim_product Table Creation In Progress")
        await db.execute(text("""
            CREATE TABLE IF NOT EXISTS churn_analytics.dim_product (
                product_key UUID NOT NULL,
                product_name TEXT NULL,
                sub_product_name TEXT NULL,
                product_item_name TEXT NULL,
                is_active BOOLEAN NULL,
                CONSTRAINT dim_product_pkey PRIMARY KEY (product_key)
            );
        """))
        await db.commit()
        logging.info("dim_product Table Created Or Already Exists")

    except Exception as e:
        logging.error("Error Creating dim_product Table: %s", str(e))
        await db.rollback()

async def create_fact_subscription_revenue_table(db: AsyncSession):
    try:
        logging.info("fact_subscription_revenue Table Creation In Progress")
        await db.execute(text("""
            CREATE TABLE IF NOT EXISTS churn_analytics.fact_subscription_revenue (
                date_key INT4 NOT NULL,
                customer_key UUID NOT NULL,
                product_key UUID NOT NULL,
                bu_id VARCHAR(50) NOT NULL,
                revenue NUMERIC(18, 2) NULL,
                CONSTRAINT fact_subscription_revenue_pkey PRIMARY KEY (date_key, customer_key, product_key, bu_id),
                CONSTRAINT fk_bu FOREIGN KEY (bu_id) REFERENCES churn_analytics.dim_bu(bu_id),
                CONSTRAINT fk_customer FOREIGN KEY (customer_key) REFERENCES churn_analytics.dim_customer(customer_key),
                CONSTRAINT fk_date FOREIGN KEY (date_key) REFERENCES churn_analytics.dim_date(date_key),
                CONSTRAINT fk_product FOREIGN KEY (product_key) REFERENCES churn_analytics.dim_product(product_key)
            );
        """))
        await db.commit()
        logging.info("fact_subscription_revenue Table Created Or Already Exists")

    except Exception as e:
        logging.error("Error Creating fact_subscription_revenue Table: %s", str(e))
        await db.rollback()

async def create_user_bu_mapping_table(db: AsyncSession):
    try:
        logging.info("user_bu_mapping Table Creation In Progress")
        await db.execute(text("""
            CREATE TABLE IF NOT EXISTS user_info.user_bu_mapping (
                id SERIAL PRIMARY KEY,
                user_email VARCHAR(255) NOT NULL UNIQUE,
                first_name VARCHAR(100) NOT NULL,
                last_name VARCHAR(100) NOT NULL,
                div_id VARCHAR(500) NOT NULL,
                div_name VARCHAR(100),
                bu_id VARCHAR(500) NOT NULL,
                bu_name VARCHAR(100),
                CONSTRAINT fk_division
                    FOREIGN KEY (div_id) 
                    REFERENCES churn_analytics.dim_division(div_id),
                CONSTRAINT fk_business_unit
                    FOREIGN KEY (bu_id) 
                    REFERENCES churn_analytics.dim_bu(bu_id)
            );
        """))
        await db.commit()
        logging.info("user_bu_mapping Table Created Or Already Exists")
    except Exception as e:
        logging.error(f"Error creating user_bu_mapping table: {e}")
        await db.rollback()
        raise

async def create_fact_customer_product_bu_table(db: AsyncSession):
    try:
        logging.info("fact_customer_product_bu Table Creation In Progress")
        await db.execute(text("""
            CREATE TABLE IF NOT EXISTS churn_analytics.fact_customer_product_bu (
                fact_id BIGSERIAL PRIMARY KEY,
                customer_key UUID NOT NULL,
                product_key UUID NOT NULL,
                bu_id VARCHAR(500) NOT NULL,
                CONSTRAINT uq_fact_customer_product_bu UNIQUE (customer_key, product_key, bu_id),
                CONSTRAINT fk_fact_customer_product_bu_customer FOREIGN KEY (customer_key)
                    REFERENCES churn_analytics.dim_customer(customer_key),
                CONSTRAINT fk_fact_customer_product_bu_product FOREIGN KEY (product_key)
                    REFERENCES churn_analytics.dim_product(product_key),
                CONSTRAINT fk_fact_customer_product_bu_bu FOREIGN KEY (bu_id)
                    REFERENCES churn_analytics.dim_bu(bu_id)
            );
        """))
        await db.commit()
        logging.info("fact_customer_product_bu Table Created Or Already Exists")

    except Exception as e:
        logging.error("Error Creating fact_customer_product_bu Table: %s", str(e))
        await db.rollback()
async def create_user_account_table(db: AsyncSession):
    try:
        logging.info("user_account Table Creation In Progress")
        await db.execute(text("""
            CREATE TABLE IF NOT EXISTS user_info.user_account (
                user_id UUID PRIMARY KEY,
                email TEXT UNIQUE NOT NULL,
                secret_key TEXT,
                role TEXT NOT NULL,
                can_access_all BOOLEAN DEFAULT FALSE,
                is_active BOOLEAN DEFAULT TRUE,
                created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
            );
        """))
        await db.commit()
        logging.info("user_account Table Created Or Already Exists")

    except Exception as e:
        logging.error("Error Creating user_account Table: %s", str(e))
        await db.rollback()
