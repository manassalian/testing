import uuid
from sqlalchemy import Column, String, Boolean, Integer, Numeric, ForeignKey, Text,BigInteger,UniqueConstraint
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship, declarative_base

Base = declarative_base()

# -----------------------
# Dimension Tables
# -----------------------

class DimDivision(Base):
    __tablename__ = "dim_division"
    __table_args__ = {"schema": "churn_analytics"}

    div_id = Column(String(50), primary_key=True)
    division_name = Column(String(255), nullable=False)

    # Relationship to BU
    bus = relationship("DimBU", back_populates="division")


class DimBU(Base):
    __tablename__ = "dim_bu"
    __table_args__ = {"schema": "churn_analytics"}

    bu_id = Column(String(50), primary_key=True)
    div_id = Column(String(50), ForeignKey("churn_analytics.dim_division.div_id"), nullable=False)
    bu_name = Column(String(255), nullable=False)

    # Relationship back to Division
    division = relationship("DimDivision", back_populates="bus")


class DimCustomer(Base):
    __tablename__ = "dim_customer"
    __table_args__ = {"schema": "churn_analytics"}

    customer_key = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    customer = Column(Text, nullable=True)
    customer_name = Column(Text, nullable=True)
    country_code = Column(Text, nullable=True)
    is_active = Column(Boolean, nullable=True)

    # Relationship to Fact table
    subscriptions = relationship("FactSubscriptionRevenue", back_populates="customer")


class DimDate(Base):
    __tablename__ = "dim_date"
    __table_args__ = {"schema": "churn_analytics"}

    date_key = Column(Integer, primary_key=True)
    year = Column(Integer, nullable=True)
    month = Column(Integer, nullable=True)
    quarter = Column(Integer, nullable=True)

    subscriptions = relationship("FactSubscriptionRevenue", back_populates="date")


class DimGeography(Base):
    __tablename__ = "dim_geography"
    __table_args__ = {"schema": "churn_analytics"}

    country_code = Column(Text, primary_key=True)
    country = Column(Text, nullable=True)


class DimProduct(Base):
    __tablename__ = "dim_product"
    __table_args__ = {"schema": "churn_analytics"}

    product_key = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    product_name = Column(Text, nullable=True)
    sub_product_name = Column(Text, nullable=True)
    product_item_name = Column(Text, nullable=True)
    is_active = Column(Boolean, nullable=True)

    subscriptions = relationship("FactSubscriptionRevenue", back_populates="product")


# -----------------------
# Fact Table
# -----------------------

class FactSubscriptionRevenue(Base):
    __tablename__ = "fact_subscription_revenue"
    __table_args__ = {"schema": "churn_analytics"}

    date_key = Column(Integer, ForeignKey("churn_analytics.dim_date.date_key"), primary_key=True)
    customer_key = Column(UUID(as_uuid=True), ForeignKey("churn_analytics.dim_customer.customer_key"), primary_key=True)
    product_key = Column(UUID(as_uuid=True), ForeignKey("churn_analytics.dim_product.product_key"), primary_key=True)
    bu_id = Column(String(50), ForeignKey("churn_analytics.dim_bu.bu_id"), primary_key=True)
    revenue = Column(Numeric(18, 2), nullable=True)

    # Relationships
    date = relationship("DimDate", back_populates="subscriptions")
    customer = relationship("DimCustomer", back_populates="subscriptions")
    product = relationship("DimProduct", back_populates="subscriptions")
    bu = relationship("DimBU")


class UserBUMapping(Base):
    __tablename__ = 'user_bu_mapping'
    __table_args__ = (
        {'schema': 'user_info'},
    )

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_email = Column(String(255), nullable=False, unique=True)
    first_name = Column(String(100), nullable=False)
    last_name = Column(String(100), nullable=False)

    div_id = Column(String(500), ForeignKey('churn_analytics.dim_division.div_id'), nullable=False)
    div_name = Column(String(100))

    bu_id = Column(String(500), ForeignKey('churn_analytics.dim_bu.bu_id'), nullable=False)
    bu_name = Column(String(100))

class FactCustomerProductBU(Base):
    __tablename__ = "fact_customer_product_bu"
    __table_args__ = (
        UniqueConstraint("customer_key", "product_key", "bu_id"),
        {"schema": "churn_analytics"},
    )

    fact_id = Column(BigInteger, primary_key=True)
    customer_key = Column(
        UUID,
        ForeignKey("churn_analytics.dim_customer.customer_key"),
        nullable=False,
    )
    product_key = Column(
        UUID,
        ForeignKey("churn_analytics.dim_product.product_key"),
        nullable=False,
    )
    bu_id = Column(
        String(500),
        ForeignKey("churn_analytics.dim_bu.bu_id"),
        nullable=False,
    )