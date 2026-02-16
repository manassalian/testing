from pydantic import BaseModel
from typing import Optional, Dict, Any,List,Union,Set

from pydantic import BaseModel
from typing import Optional


class ChurnMetricResponse(BaseModel):
    churned_customers: int
    active_customers:int
    total_customers: int
    churn_rate_percent: float
    active_customer_percent:float
    # dynamic level field (optional)
    business_unit: Optional[str] = None
    main_product: Optional[str] = None
    sub_product: Optional[str] = None
    product_item: Optional[str] = None
    country_code:Optional[str]=None

class ChurnRiskResponse(BaseModel):
    Business_Unit: Optional[str] = None
    Main_Product_Name: Optional[str] = None
    Sub_Product_Name: Optional[str] = None
    Product_Item_Name: Optional[str] = None
    Risk_Score_Category: Optional[str] = None
    customer_count: int





class ChurnFilter(BaseModel):
    Month: Optional[List[int]] = None
    Business_Unit: Optional[List[str]] = None
    Customer_Country_Code: Optional[List[str]] = None
    Main_Product_Name: Optional[List[str]] = None
    Sub_Product_Name:Optional[List[str]] = None
    Product_Item_Name:Optional[List[str]] = None
    Churn_Status: Optional[List[str]] = None
    Churn_Month: Optional[List[str]] = None


class ChurnRiskFilter(BaseModel):
    Month: Optional[List[int]] = None
    Business_Unit: Optional[List[str]] = None
    Customer_Country_Code: Optional[List[str]] = None
    Main_Product_Name: Optional[List[str]] = None
    Sub_Product_Name:Optional[List[str]] = None
    Product_Item_Name:Optional[List[str]] = None
    Risk_Score_Category:Optional[List[str]] = None


class ChurnRequest(BaseModel):
    extra_dimensions: Optional[List[str]] = []
    filters: Optional[ChurnFilter] = None
