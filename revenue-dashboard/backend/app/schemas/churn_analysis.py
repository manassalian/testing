from pydantic import BaseModel
from typing import Optional, Dict, Any,List

class ChurnMetricResponse(BaseModel):
    # dynamic columns + metrics
    Churned_Count: int
    Churn_Rate: float
    Total_Customers: int

    class Config:
        extra = "allow"  # allows level dimensions dynamically

class ChurnFilter(BaseModel):
    churn_month: Optional[List[int]] = None  # [start_month, end_month]
    bu_id: Optional[List[str]] = None
    bu_name: Optional[List[str]] = None
    product_name: Optional[List[str]] = None
    sub_product_name: Optional[List[str]] = None
    country_code: Optional[List[str]] = None


class ChurnRequest(BaseModel):
    extra_dimensions: Optional[List[str]] = []  # group-by columns
    filters: Optional[ChurnFilter] = None       # dynamic filters