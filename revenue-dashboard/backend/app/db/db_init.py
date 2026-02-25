import logging
from sqlalchemy.ext.asyncio import AsyncEngine
from sqlalchemy import text

logger = logging.getLogger(__name__)


async def enable_postgresql_extensions(engine: AsyncEngine):
    """Enable required PostgreSQL extensions.
 
    Enables:
    - uuid-ossp: For UUID generation functions (uuid_generate_v4())
    """
    logger.info('Enabling PostgreSQL extensions...')
 
    try:
        async with engine.begin() as conn:
            # Enable uuid-ossp extension for UUID generation
            await conn.execute(text('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"'))
            logger.info('Extension enabled: uuid-ossp')
 
        logger.info('All PostgreSQL extensions enabled successfully')
    except Exception as e:
        logger.error(f'Error enabling PostgreSQL extensions: {str(e)}')
        raise


async def create_schema(engine: AsyncEngine):
    try:
        logger.info("Creating Schema")
        async with engine.begin() as conn:
            await conn.execute(text("CREATE SCHEMA IF NOT EXISTS raw_layer;"))
            await conn.execute(text("CREATE SCHEMA IF NOT EXISTS churn_analytics;"))
            await conn.execute(text("CREATE SCHEMA IF NOT EXISTS user_info;"))
            await conn.execute(text("CREATE SCHEMA IF NOT EXISTS ml_analytics;"))

        logger.info("Schema created or already existing")
    except Exception as e:
        logger.error("Error Creating Schema: %s", str(e))
        raise


async def create_dim_division_table(engine: AsyncEngine):
    try:
        logger.info("dim_division Table Creation In Progress")
        async with engine.begin() as conn:
            await conn.execute(text("""
                CREATE TABLE IF NOT EXISTS churn_analytics.dim_division (
                    div_id VARCHAR(50) PRIMARY KEY,
                    division_name VARCHAR(255) NOT NULL
                );
            """))
        logger.info("dim_division Table Created Or Already Exists")
    except Exception as e:
        logger.error("Error Creating dim_division Table: %s", str(e))
        raise


async def create_dim_bu_table(engine: AsyncEngine):
    try:
        logger.info("dim_bu Table Creation In Progress")
        async with engine.begin() as conn:
            await conn.execute(text("""
                CREATE TABLE IF NOT EXISTS churn_analytics.dim_bu (
                    bu_id VARCHAR(50) PRIMARY KEY,
                    div_id VARCHAR(50) NOT NULL,
                    bu_name VARCHAR(255) NOT NULL,
                    CONSTRAINT fk_div
                        FOREIGN KEY(div_id) 
                        REFERENCES churn_analytics.dim_division(div_id)
                );
            """))
        logger.info("dim_bu Table Created Or Already Exists")
    except Exception as e:
        logger.error("Error Creating dim_bu Table: %s", str(e))
        raise


async def create_dim_customer_table(engine: AsyncEngine):
    try:
        logger.info("dim_customer Table Creation In Progress")
        async with engine.begin() as conn:
            await conn.execute(text("""
                CREATE TABLE IF NOT EXISTS churn_analytics.dim_customer (
                    customer_key UUID PRIMARY KEY,
                    customer TEXT NULL,
                    customer_name TEXT NULL,
                    country_code TEXT NULL,
                    is_active BOOLEAN NULL
                );
            """))
        logger.info("dim_customer Table Created Or Already Exists")
    except Exception as e:
        logger.error("Error Creating dim_customer Table: %s", str(e))
        raise


async def create_dim_date_table(engine: AsyncEngine):
    try:
        logger.info("dim_date Table Creation In Progress")
        async with engine.begin() as conn:
            await conn.execute(text("""
                CREATE TABLE IF NOT EXISTS churn_analytics.dim_date (
                    date_key INT4 NOT NULL,
                    "year" INT4 NULL,
                    "month" INT4 NULL,
                    quarter INT4 NULL,
                    CONSTRAINT dim_date_pkey PRIMARY KEY (date_key)
                );
            """))
        logger.info("dim_date Table Created Or Already Exists")
    except Exception as e:
        logger.error("Error Creating dim_date Table: %s", str(e))
        raise


async def create_dim_geography_table(engine: AsyncEngine):
    try:
        logger.info("dim_geography Table Creation In Progress")
        async with engine.begin() as conn:
            await conn.execute(text("""
                CREATE TABLE IF NOT EXISTS churn_analytics.dim_geography (
                    country_code TEXT NOT NULL,
                    country TEXT NULL,
                    CONSTRAINT dim_geography_pkey PRIMARY KEY (country_code)
                );
            """))
        logger.info("dim_geography Table Created Or Already Exists")
    except Exception as e:
        logger.error("Error Creating dim_geography Table: %s", str(e))
        raise


async def create_dim_product_table(engine: AsyncEngine):
    try:
        logger.info("dim_product Table Creation In Progress")
        async with engine.begin() as conn:
            await conn.execute(text("""
                CREATE TABLE IF NOT EXISTS churn_analytics.dim_product (
                    product_key UUID NOT NULL,
                    product_name TEXT NULL,
                    sub_product_name TEXT NULL,
                    product_item_name TEXT NULL,
                    is_active BOOLEAN NULL,
                    CONSTRAINT dim_product_pkey PRIMARY KEY (product_key)
                );
            """))
        logger.info("dim_product Table Created Or Already Exists")
    except Exception as e:
        logger.error("Error Creating dim_product Table: %s", str(e))
        raise


async def create_fact_subscription_revenue_table(engine: AsyncEngine):
    try:
        logger.info("fact_subscription_revenue Table Creation In Progress")
        async with engine.begin() as conn:
            await conn.execute(text("""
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
        logger.info("fact_subscription_revenue Table Created Or Already Exists")
    except Exception as e:
        logger.error("Error Creating fact_subscription_revenue Table: %s", str(e))
        raise


async def create_user_bu_mapping_table(engine: AsyncEngine):
    try:
        logger.info("user_bu_mapping Table Creation In Progress")
        async with engine.begin() as conn:
            await conn.execute(text("""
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
        logger.info("user_bu_mapping Table Created Or Already Exists")
    except Exception as e:
        logger.error(f"Error creating user_bu_mapping table: {e}")
        raise


async def create_fact_customer_product_bu_table(engine: AsyncEngine):
    try:
        logger.info("fact_customer_product_bu Table Creation In Progress")
        async with engine.begin() as conn:
            await conn.execute(text("""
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
        logger.info("fact_customer_product_bu Table Created Or Already Exists")
    except Exception as e:
        logger.error("Error Creating fact_customer_product_bu Table: %s", str(e))
        raise


async def create_user_account_table(engine: AsyncEngine):
    try:
        logger.info("user_account Table Creation In Progress")
        async with engine.begin() as conn:
            await conn.execute(text("""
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
        logger.info("user_account Table Created Or Already Exists")
    except Exception as e:
        logger.error("Error Creating user_account Table: %s", str(e))
        raise


async def create_mv_subscription_revenue(engine: AsyncEngine):
    try:
        logger.info("mv_subscription_revenue Materialized View Creation In Progress")

        async with engine.begin() as conn:

            # Drop existing materialized view (drops indexes automatically)
            await conn.execute(text("""
                DROP MATERIALIZED VIEW IF EXISTS churn_analytics.mv_subscription_revenue;
            """))

            # Create materialized view
            await conn.execute(text("""
                CREATE MATERIALIZED VIEW churn_analytics.mv_subscription_revenue
                
                AS 
                SELECT 
                    fsr.date_key,
                    dd2.division_name,
                    fsr.bu_id,
                    db.bu_name,
                    fsr.product_key,
                    dd.quarter,
                    dp.product_name,
                    dp.sub_product_name,
                    dp.product_item_name,
                    fsr.customer_key,
                    dc.customer,
                    dc.customer_name,
                    dc.country_code,
                    dg.country,
                    fsr.revenue
                FROM churn_analytics.fact_subscription_revenue fsr
                LEFT JOIN churn_analytics.dim_bu db 
                    ON fsr.bu_id::text = db.bu_id::text
                LEFT JOIN churn_analytics.dim_product dp 
                    ON fsr.product_key = dp.product_key
                LEFT JOIN churn_analytics.dim_customer dc 
                    ON fsr.customer_key = dc.customer_key
                LEFT JOIN churn_analytics.dim_geography dg 
                    ON dc.country_code = dg.country_code
                LEFT JOIN churn_analytics.dim_date dd 
                    ON fsr.date_key = dd.date_key
                LEFT JOIN churn_analytics.dim_division dd2 
                    ON db.div_id::text = dd2.div_id::text
                ;
            """))

            # Recreate indexes
            await conn.execute(text("""
                CREATE INDEX idx_mv_bu_customer 
                ON churn_analytics.mv_subscription_revenue (bu_id, customer_key);
            """))

            await conn.execute(text("""
                CREATE INDEX idx_mv_date_customer 
                ON churn_analytics.mv_subscription_revenue (date_key, customer_key);
            """))

            await conn.execute(text("""
                CREATE INDEX idx_mv_division 
                ON churn_analytics.mv_subscription_revenue (division_name);
            """))

            await conn.execute(text("""
                CREATE INDEX idx_mv_item 
                ON churn_analytics.mv_subscription_revenue (product_item_name);
            """))

            await conn.execute(text("""
                CREATE INDEX idx_mv_product 
                ON churn_analytics.mv_subscription_revenue (product_key);
            """))

            await conn.execute(text("""
                CREATE INDEX idx_mv_subproduct 
                ON churn_analytics.mv_subscription_revenue (sub_product_name);
            """))

        logger.info("mv_subscription_revenue Materialized View Created Successfully")

    except Exception as e:
        logger.error("Error Creating mv_subscription_revenue Materialized View: %s", str(e))
        raise


async def create_mv_case_data(engine: AsyncEngine):
    try:
        logger.info("mv_case_data Materialized View Creation In Progress")

        async with engine.begin() as conn:

            # Drop existing materialized view
            await conn.execute(text("""
                DROP MATERIALIZED VIEW IF EXISTS churn_analytics.mv_case_data;
            """))

            # Create materialized view
            await conn.execute(text("""
                CREATE MATERIALIZED VIEW churn_analytics.mv_case_data AS
                SELECT 
                    cd."Opened_YYYYMM",
                    cd."Resolved_YYYYMM",
                    cd."CaseNumber",
                    cd."CaseType",
                    dd.division_name AS "Division",
                    cd."ServiceBusinessUnit",
                    bp."MainProductName",
                    bp."SubProductName",
                    bp."ProductItemName",
                    cd."SalesItemNumber",
                    cd."SalesItemName",
                    cd."Status",
                    cd."ContactChannel",
                    cd."MasterdataCode",
                    cd."Account_Name"
                FROM raw_layer.case_data cd
                LEFT JOIN raw_layer.bridge_product_sale_item_number bp 
                    ON cd."SalesItemNumber" = bp."MasterdataCode"
                LEFT JOIN churn_analytics.dim_bu db 
                    ON db.bu_name = bp."BU_UnitName"
                LEFT JOIN churn_analytics.dim_division dd 
                    ON db.div_id = dd.div_id
                ;
            """))

            # Create unique index
            await conn.execute(text("""
                CREATE UNIQUE INDEX idx_mv_case_data_unique
                ON churn_analytics.mv_case_data ("CaseNumber");
            """))

        logger.info("mv_case_data Materialized View Created Successfully")

    except Exception as e:
        logger.error("Error Creating mv_case_data Materialized View: %s", str(e))
        raise


async def create_subscription_revenue_labeled_table(engine: AsyncEngine):
    try:
        logger.info("subscription_revenue_labeled Table Creation In Progress")

        async with engine.begin() as conn:

            # Create Table
            await conn.execute(text("""
                CREATE TABLE IF NOT EXISTS ml_analytics.subscription_revenue_labeled (
                    "Business_Unit" text NULL,
                    "Customer_Country_Code" text NULL,
                    "Customer" text NULL,
                    "Customer_Name" text NULL,
                    "GCOAERP" text NULL,
                    "Main_Product_Name" text NULL,
                    "Sub_Product_Name" text NULL,
                    "Product_Item_Name" text NULL,
                    "Month" text NULL,
                    "Revenue" float8 NULL,
                    "Churn_Label" int8 NULL,
                    "Churn_Status" text NULL,
                    "Latest_Revenue" float8 NULL,
                    "Latest_Month" text NULL,
                    "Total_Revenue" float8 NULL,
                    "Avg_Revenue" float8 NULL,
                    "Churn_Month" text NULL,
                    id bigserial NOT NULL,
                    "Division" VARCHAR(255) NULL,
                    
                    CONSTRAINT subscription_revenue_labeled_pkey PRIMARY KEY (id)
                );
            """))

            # Create Indexes
            await conn.execute(text("""
                CREATE INDEX IF NOT EXISTS idx_subscription_business_unit
                ON ml_analytics.subscription_revenue_labeled USING btree ("Business_Unit");
            """))

            await conn.execute(text("""
                CREATE INDEX IF NOT EXISTS idx_subscription_churn_label
                ON ml_analytics.subscription_revenue_labeled USING btree ("Churn_Label");
            """))

            await conn.execute(text("""
                CREATE INDEX IF NOT EXISTS idx_subscription_country
                ON ml_analytics.subscription_revenue_labeled USING btree ("Customer_Country_Code");
            """))

            await conn.execute(text("""
                CREATE INDEX IF NOT EXISTS idx_subscription_month
                ON ml_analytics.subscription_revenue_labeled USING btree ("Month");
            """))

            await conn.execute(text("""
                CREATE INDEX IF NOT EXISTS idx_subscription_month_business_unit
                ON ml_analytics.subscription_revenue_labeled USING btree ("Month", "Business_Unit");
            """))

        logger.info("subscription_revenue_labeled Table Created Or Already Exists")

    except Exception as e:
        logger.error("Error Creating subscription_revenue_labeled Table: %s", str(e))
        raise

async def create_rf_churn_predictions_table(engine: AsyncEngine):
    try:
        logger.info("rf_churn_predictions Table Creation In Progress")
        async with engine.begin() as conn:
            # Create table
            await conn.execute(text("""
                CREATE TABLE IF NOT EXISTS ml_analytics.rf_churn_predictions (
                    "Business_Unit" VARCHAR(255) NULL,
                    "Customer_Country_Code" VARCHAR(10) NULL,
                    "Customer" VARCHAR(255) NULL,
                    "Customer_Name" VARCHAR(500) NULL,
                    "GCOAERP" VARCHAR(255) NULL,
                    "Main_Product_Name" VARCHAR(500) NULL,
                    "Sub_Product_Name" VARCHAR(500) NULL,
                    "Product_Item_Name" VARCHAR(500) NULL,
                    "Month" INT4 NULL,
                    "Revenue" NUMERIC(15, 2) NULL,
                    "Churn_Label" INT4 NULL,
                    "Churn_Status" VARCHAR(50) NULL,
                    "Latest_Revenue" NUMERIC(15, 2) NULL,
                    "Latest_Month" VARCHAR(10) NULL,
                    "Total_Revenue" NUMERIC(15, 2) NULL,
                    "Avg_Revenue" NUMERIC(15, 2) NULL,
                    "Total_Months" INT4 NULL,
                    "Churn_Probability" NUMERIC(10, 6) NULL,
                    "Churn_Prediction" INT4 NULL,
                    "Model_Trained_On" VARCHAR(255) NULL,
                    "Risk_Score_Category" VARCHAR(50) NULL,
                    "Prediction_Timestamp" TIMESTAMP DEFAULT CURRENT_TIMESTAMP NULL,
                    id SERIAL4 NOT NULL,
                    "Division" VARCHAR(255) NULL,
                    CONSTRAINT rf_churn_predictions_pkey PRIMARY KEY (id)
                );
            """))
            # Create indexes
            await conn.execute(text("""
                CREATE INDEX IF NOT EXISTS idx_rf_churn_customer 
                ON ml_analytics.rf_churn_predictions ("Customer");
            """))
            await conn.execute(text("""
                CREATE INDEX IF NOT EXISTS idx_rf_churn_customer_month 
                ON ml_analytics.rf_churn_predictions ("Customer","Month");
            """))
            await conn.execute(text("""
                CREATE INDEX IF NOT EXISTS idx_rf_churn_month 
                ON ml_analytics.rf_churn_predictions ("Month");
            """))
            await conn.execute(text("""
                CREATE INDEX IF NOT EXISTS idx_rf_churn_pred_risk 
                ON ml_analytics.rf_churn_predictions ("Churn_Prediction","Risk_Score_Category");
            """))
            await conn.execute(text("""
                CREATE INDEX IF NOT EXISTS idx_rf_churn_prediction 
                ON ml_analytics.rf_churn_predictions ("Churn_Prediction");
            """))
            await conn.execute(text("""
                CREATE INDEX IF NOT EXISTS idx_rf_churn_prediction_ts 
                ON ml_analytics.rf_churn_predictions ("Prediction_Timestamp");
            """))
            await conn.execute(text("""
                CREATE INDEX IF NOT EXISTS idx_rf_churn_risk_category 
                ON ml_analytics.rf_churn_predictions ("Risk_Score_Category");
            """))
        logger.info("rf_churn_predictions Table Created Or Already Exists")
    except Exception as e:
        logger.error("Error Creating rf_churn_predictions Table: %s", str(e))
        raise


async def create_mv_subscription_user_base(engine: AsyncEngine):
    try:
        logger.info("mv_subscription_user_base Materialized View Creation In Progress")

        async with engine.begin() as conn:

            # Drop existing materialized view (drops indexes automatically)
            await conn.execute(text("""
                 DROP MATERIALIZED VIEW IF EXISTS ml_analytics.mv_subscription_user_base;
             """))

            # Create materialized view
            await conn.execute(text("""
                 CREATE MATERIALIZED VIEW ml_analytics.mv_subscription_user_base
                 AS
                 SELECT DISTINCT
                     "Division",
                     "Business_Unit",
                     "Main_Product_Name",
                     "Sub_Product_Name",
                     "Product_Item_Name",
                     "Customer",
                     "Customer_Country_Code",
                     "Month"::INTEGER AS "Month"
                 FROM ml_analytics.subscription_revenue_labeled;
             """))

            # Recreate indexes
            await conn.execute(text("""
                 CREATE INDEX idx_mv_user_base_month
                 ON ml_analytics.mv_subscription_user_base ("Month");
             """))

            await conn.execute(text("""
                 CREATE INDEX idx_mv_user_base_country
                 ON ml_analytics.mv_subscription_user_base ("Customer_Country_Code");
             """))

        logger.info("mv_subscription_user_base Materialized View Created Successfully")

    except Exception as e:
        logger.error("Error Creating mv_subscription_user_base Materialized View: %s", str(e))
        raise
 


