from sqlalchemy import (
    Column,
    String,
    Float,
    BigInteger,
)
from sqlalchemy.orm import declarative_base

Base = declarative_base()


class SubscriptionRevenueLabeled(Base):
    __tablename__ = "subscription_revenue_labeled"
    __table_args__ = {"schema": "ml_analytics"}

    # Primary Key (bigserial)
    id = Column(BigInteger, primary_key=True, index=True)

    Business_Unit = Column(String, nullable=True)
    Customer_Country_Code = Column(String, nullable=True)
    Customer = Column(String, nullable=True)
    Customer_Name = Column(String, nullable=True)
    GCOAERP = Column(String, nullable=True)
    Main_Product_Name = Column(String, nullable=True)
    Sub_Product_Name = Column(String, nullable=True)
    Product_Item_Name = Column(String, nullable=True)
    Month = Column(String, nullable=True)

    Revenue = Column(Float, nullable=True)
    Churn_Label = Column(BigInteger, nullable=True)
    Churn_Status = Column(String, nullable=True)

    Latest_Revenue = Column(Float, nullable=True)
    Latest_Month = Column(String, nullable=True)

    Total_Revenue = Column(Float, nullable=True)
    Avg_Revenue = Column(Float, nullable=True)

    Churn_Month = Column(String, nullable=True)


