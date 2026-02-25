from sqlalchemy import (
    Column,
    String,
    Float,
    BigInteger,
    Integer,
    Numeric,
    text,
    TIMESTAMP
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
    Division = Column(String, nullable=True)



class RFChurnPrediction(Base):
    __tablename__ = "rf_churn_predictions"
    __table_args__ = {"schema": "ml_analytics"}

    id = Column(Integer, primary_key=True, autoincrement=True)

    Business_Unit = Column(String(255))
    Customer_Country_Code = Column(String(10))
    Customer = Column(String(255))
    Customer_Name = Column(String(500))
    GCOAERP = Column(String(255))
    Main_Product_Name = Column(String(500))
    Sub_Product_Name = Column(String(500))
    Product_Item_Name = Column(String(500))
    Month = Column(String(10))
    Revenue = Column(Numeric(15, 2))
    Churn_Label = Column(Integer)
    Churn_Status = Column(String(50))
    Latest_Revenue = Column(Numeric(15, 2))
    Latest_Month = Column(String(10))
    Total_Revenue = Column(Numeric(15, 2))
    Avg_Revenue = Column(Numeric(15, 2))
    Total_Months = Column(Integer)
    Churn_Probability = Column(Numeric(10, 6))
    Churn_Prediction = Column(Integer)
    Model_Trained_On = Column(String(255))
    Risk_Score_Category = Column(String(50))
    Prediction_Timestamp = Column(
        TIMESTAMP,
        server_default=text("CURRENT_TIMESTAMP")
    )
    Division = Column(String, nullable=True)



