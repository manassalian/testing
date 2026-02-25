from sqlalchemy import Column, Integer, String, Numeric
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()


class SubscriptionRevenueMV(Base):
    __tablename__ = "mv_subscription_revenue"
    __table_args__ = {"schema": "churn_analytics"}  # schema of the view

    # Columns from the materialized view
    date_key = Column(String, primary_key=True)
    division_name = Column(String, primary_key=True)
    bu_id = Column(String, primary_key=True)
    bu_name = Column(String)
    product_key = Column(String, primary_key=True)
    quarter      = Column(Integer)
    product_name = Column(String)
    sub_product_name = Column(String)
    product_item_name = Column(String)
    customer_key = Column(String, primary_key=True)
    customer = Column(String)
    customer_name = Column(String)
    country_code = Column(String)
    country = Column(String)
    revenue = Column(Numeric)


class MVCaseData(Base):
    __tablename__ = "mv_case_data"
    __table_args__ = (
        {"schema": "churn_analytics"}
    )

    Opened_YYYYMM = Column(Integer)
    Resolved_YYYYMM = Column(Integer)
    CaseNumber = Column(String, primary_key=True)
    CaseType = Column(String)
    Division  = Column(String)
    ServiceBusinessUnit = Column(String)
    MainProductName = Column(String)
    SubProductName = Column(String)
    ProductItemName = Column(String)
    SalesItemNumber = Column(String)
    SalesItemName = Column(String)
    Status = Column(String)
    ContactChannel = Column(String)
    MasterdataCode = Column(String)
    Account_Name = Column(String)

class MVSubscriptionUserBase(Base):
    __tablename__ = "mv_subscription_user_base"
    __table_args__ = (

        {"schema": "ml_analytics"}
    )
    Division = Column(String, primary_key=True)
    Business_Unit = Column(String, primary_key=True)
    Main_Product_Name = Column(String, primary_key=True)
    Sub_Product_Name = Column(String, primary_key=True)
    Product_Item_Name = Column(String, primary_key=True)
    Customer = Column(String, primary_key=True)
    Customer_Country_Code = Column(String, primary_key=True)
    Month = Column(Integer, primary_key=True)

