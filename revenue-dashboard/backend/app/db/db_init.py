import logging
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import text


async def create_schema(db: AsyncSession):
    try:
        logging.info("Creating Schema")

        await db.execute(text("CREATE SCHEMA IF NOT EXISTS raw_layer;"))
        await db.execute(text("CREATE SCHEMA IF NOT EXISTS churn_analytics;"))
        await db.execute(text("CREATE SCHEMA IF NOT EXISTS user_info;"))
        await db.execute(text("CREATE SCHEMA IF NOT EXISTS ml_analytics;"))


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


async def create_mv_subscription_revenue(db: AsyncSession):
    try:
        logging.info("mv_subscription_revenue Materialized View Creation In Progress")

        # Create Materialized View
        await db.execute(text("""
            CREATE MATERIALIZED VIEW IF NOT EXISTS churn_analytics.mv_subscription_revenue AS
            SELECT 
                fsr.date_key,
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
                ON fsr.bu_id = db.bu_id
            LEFT JOIN churn_analytics.dim_product dp 
                ON fsr.product_key = dp.product_key
            LEFT JOIN churn_analytics.dim_customer dc  
                ON fsr.customer_key = dc.customer_key
            LEFT JOIN churn_analytics.dim_geography dg 
                ON dc.country_code = dg.country_code
            LEFT JOIN churn_analytics.dim_date dd 
                ON fsr.date_key = dd.date_key;
        """))

        # Create Indexes
        await db.execute(text("""
            CREATE INDEX IF NOT EXISTS idx_mv_date_customer 
            ON churn_analytics.mv_subscription_revenue(date_key, customer_key);
        """))

        await db.execute(text("""
            CREATE INDEX IF NOT EXISTS idx_mv_bu_customer 
            ON churn_analytics.mv_subscription_revenue(bu_id, customer_key);
        """))

        await db.execute(text("""
            CREATE INDEX IF NOT EXISTS idx_mv_product 
            ON churn_analytics.mv_subscription_revenue(product_key);
        """))

        await db.execute(text("""
            CREATE INDEX IF NOT EXISTS idx_mv_subproduct 
            ON churn_analytics.mv_subscription_revenue(sub_product_name);
        """))

        await db.execute(text("""
            CREATE INDEX IF NOT EXISTS idx_mv_item 
            ON churn_analytics.mv_subscription_revenue(product_item_name);
        """))

        await db.commit()
        logging.info("mv_subscription_revenue Materialized View Created Or Already Exists")

    except Exception as e:
        logging.error("Error Creating mv_subscription_revenue Materialized View: %s", str(e))
        await db.rollback()



async def create_mv_case_data(db: AsyncSession):
    try:
        logging.info("mv_case_data Materialized View Creation In Progress")

        # Create Materialized View
        await db.execute(text("""
            CREATE MATERIALIZED VIEW IF NOT EXISTS churn_analytics.mv_case_data AS
            SELECT 
                cd."Opened_YYYYMM",
                cd."Resolved_YYYYMM",
                cd."CaseNumber",
                cd."CaseType",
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
                ON cd."SalesItemNumber" = bp."MasterdataCode";
        """))

        # Create Unique Index (Required for CONCURRENT refresh)
        await db.execute(text("""
            CREATE UNIQUE INDEX IF NOT EXISTS idx_mv_case_data_unique
            ON churn_analytics.mv_case_data ("CaseNumber");
        """))

        await db.commit()
        logging.info("mv_case_data Materialized View Created Or Already Exists")

    except Exception as e:
        logging.error("Error Creating mv_case_data Materialized View: %s", str(e))
        await db.rollback()



async def create_subscription_revenue_labeled_table(db: AsyncSession):
    try:
        logging.info("subscription_revenue_labeled Table Creation In Progress")

        # Create Table
        await db.execute(text("""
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
                CONSTRAINT subscription_revenue_labeled_pkey PRIMARY KEY (id)
            );
        """))

        # Create Indexes
        await db.execute(text("""
            CREATE INDEX IF NOT EXISTS idx_subscription_business_unit 
            ON ml_analytics.subscription_revenue_labeled USING btree ("Business_Unit");
        """))

        await db.execute(text("""
            CREATE INDEX IF NOT EXISTS idx_subscription_churn_label 
            ON ml_analytics.subscription_revenue_labeled USING btree ("Churn_Label");
        """))

        await db.execute(text("""
            CREATE INDEX IF NOT EXISTS idx_subscription_country 
            ON ml_analytics.subscription_revenue_labeled USING btree ("Customer_Country_Code");
        """))

        await db.execute(text("""
            CREATE INDEX IF NOT EXISTS idx_subscription_month 
            ON ml_analytics.subscription_revenue_labeled USING btree ("Month");
        """))

        await db.execute(text("""
            CREATE INDEX IF NOT EXISTS idx_subscription_month_business_unit 
            ON ml_analytics.subscription_revenue_labeled USING btree ("Month", "Business_Unit");
        """))

        await db.commit()
        logging.info("subscription_revenue_labeled Table Created Or Already Exists")

    except Exception as e:
        logging.error("Error Creating subscription_revenue_labeled Table: %s", str(e))
        await db.rollback()


