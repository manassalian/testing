from pydantic import BaseModel, ConfigDict, field_serializer
from typing import Optional, Dict, Any, List, Union
from decimal import Decimal


class ChurnMetricResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    churned_customers: int
    active_customers: int
    total_customers: int
    churn_rate_percent: Union[float, Decimal]
    active_customer_percent: Union[float, Decimal]

    # Serialize Decimal as float
    @field_serializer('churn_rate_percent', 'active_customer_percent')
    def serialize_decimal(self, value: Union[float, Decimal]) -> float:
        return float(value) if value is not None else 0.0
    # dynamic level field (optional)
    business_unit: Optional[str] = None
    main_product: Optional[str] = None
    sub_product: Optional[str] = None
    product_item: Optional[str] = None
    country_code: Optional[str] = None
    # extra dimensions (optional)
    churn_month: Optional[int] = None
    churn_status: Optional[str] = None



class ChurnFilter(BaseModel):
    Month: Optional[List[int]] = None
    Business_Unit: Optional[List[str]] = None
    Customer_Country_Code: Optional[List[str]] = None
    Main_Product_Name: Optional[List[str]] = None
    Sub_Product_Name:Optional[List[str]] = None
    Product_Item_Name:Optional[List[str]] = None
    Churn_Status: Optional[List[str]] = None
    Churn_Month: Optional[List[int]] = None  # Fixed: Should be int (YYYYMM format), not str


class ChurnRequest(BaseModel):
    extra_dimensions: Optional[List[str]] = []
    filters: Optional[ChurnFilter] = None
