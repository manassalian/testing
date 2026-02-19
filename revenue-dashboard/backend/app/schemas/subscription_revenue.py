from pydantic import BaseModel
from typing import Optional,Dict,Any
from typing import List

class RevenueMetricResponse(BaseModel):
    division_name:Optional[str]=None
    bu_id: Optional[str] = None
    bu_name: Optional[str] = None
    product_name: Optional[str] = None
    sub_product_name: Optional[str] = None
    product_item_name:Optional[str]=None
    country_code: Optional[str] = None
    country:Optional[str]=None
    customer_name: Optional[str] = None
    customer: Optional[str] = None
    date_key:Optional[int]=None
    quarter:Optional[int]=None
    total_revenue: Optional[float] = None
    total_customer: Optional[int] = None
    total_bu:Optional[int] = None
    total_product: Optional[int] = None
    total_subproduct: Optional[int] = None
    total_product_item: Optional[int] = None
    average_revenue:Optional[float]=None
    churn_status:Optional[str]=None
    churn_month:Optional[int]=None
    model_config = {
        "extra": "forbid",  # optional, forbids unknown fields
        "exclude_none": True  # <-- important! excludes None fields in output
    }

class RevenueMetricRequest(BaseModel):
    level: str
    extra_dimensions: Optional[List[str]] = []
    extra_metrics: Optional[List[str]] = []
    filters: Optional[Dict[str, Any]] = {}


class SubscriptionRevenueFilter(BaseModel):
    date_key: Optional[List[int]] = None   # [start_month, end_month]
    division_name: Optional[List[str]] = None   # single or multiple divisions
    bu_id: Optional[List[str]] = None      # single or multiple BUs
    bu_name: Optional[List[str]] = None  # single or multiple BUs
    product_name: Optional[List[str]] = None
    sub_product_name: Optional[List[str]] = None
    product_item_name: Optional[List[str]] = None
    country_code: Optional[List[str]] = None