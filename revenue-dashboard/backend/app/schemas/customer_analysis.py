from pydantic import BaseModel, Field,field_validator,model_validator,ConfigDict
from typing import List,Optional


class CustomerRevenueItem(BaseModel):
    customer: str
    customer_name: Optional[str] = None
    divisions: Optional[List[str]] = None
    division_count: Optional[int] = None
    business_units: Optional[List[str]] = None
    business_unit_count: Optional[int] = None
    product_count: int
    products: List[str]
    product_item_count: int
    product_items: List[str]
    total_revenue: float
    average_revenue:float


class PaginatedCustomerRevenueResponse(BaseModel):
    page: int
    limit: int
    total_records: int
    total_pages: int
    has_next: bool
    has_previous: bool
    data: List[CustomerRevenueItem]

class CustomerMonthlyRevenueRequest(BaseModel):
    customer: str  # mandatory
    start_month: Optional[int] = None  # YYYY-MM
    end_month: Optional[int] = None    # YYYY-MM
    customer_name: Optional[str] = None
    product_item: Optional[str] = None

class CustomerMonthlyRevenueItem(BaseModel):
    customer: str
    customer_name: Optional[str] = None
    product_item: Optional[str] = None
    month: int
    total_revenue: float


class CustomerMonthlyRevenueResponse(BaseModel):
    data: List[CustomerMonthlyRevenueItem]
    total_revenue: float  # Sum across all returned rows




class CaseDataFilterSchema(BaseModel):
    Account_Name: str  # Mandatory
    Status: Optional[str] = None
    Opened_YYYYMM_start: Optional[int] = None
    Opened_YYYYMM_end: Optional[int] = None
    Resolved_YYYYMM_start: Optional[int] = None
    Resolved_YYYYMM_end: Optional[int] = None
    CaseType: Optional[str] = None
    ServiceBusinessUnit: Optional[str] = None
    MainProductName: Optional[str] = None
    SubProductName: Optional[str] = None
    ProductItemName: Optional[str] = None
    SalesItemNumber: Optional[str] = None
    SalesItemName: Optional[str] = None
    ContactChannel: Optional[str] = None
    MasterdataCode: Optional[str] = None
    group_by: Optional[List[str]] = None

    @field_validator("Account_Name")
    @classmethod
    def account_name_must_not_be_empty(cls, v):
        if not v or not v.strip():
            raise ValueError("Account_Name is mandatory and cannot be empty.")
        return v

class CaseDataResponseSchema(BaseModel):
    Account_Name: Optional[str] = None
    Status: Optional[str] = None
    Opened_YYYYMM: Optional[int] = None   # still returned as single field in response
    Resolved_YYYYMM: Optional[int] = None  # still returned as single field in response
    CaseType: Optional[str] = None
    ServiceBusinessUnit: Optional[str] = None
    MainProductName: Optional[str] = None
    SubProductName: Optional[str] = None
    ProductItemName: Optional[str] = None
    SalesItemNumber: Optional[str] = None
    SalesItemName: Optional[str] = None
    ContactChannel: Optional[str] = None
    MasterdataCode: Optional[str] = None
    case_count: int

    class Config:
        from_attributes = True

class ChurnFilterSchema(BaseModel):
    customer_id: Optional[str] = None
    customer_name: Optional[str] = None
    product_item: Optional[str] = None

    @model_validator(mode="after")
    def validate_at_least_one(self) -> "ChurnFilterSchema":
        if not self.customer_id and not self.customer_name:
            raise ValueError("Either customer_id or customer_name must be provided.")
        return self


class ChurnPredictionRecord(BaseModel):
    customer: str
    customer_name: Optional[str] = None
    product_item_name: str
    churn_probability: Optional[float]
    risk_score_category: Optional[str]
    total_revenue: float


class ChurnPredictionResponse(BaseModel):
    customer: str
    customer_name: Optional[str] = None
    records: List[ChurnPredictionRecord]
    total_records: int

class CustomerRevenueFilterRequest(BaseModel):
    page: int = Field(default=1, ge=1, description="Page number (starts from 1)")
    limit: int = Field(default=500, ge=1, le=500, description="Number of records per page (maximum 500)")
    division: Optional[str] = Field(default=None, description="Filter by Division")
    bu: Optional[str] = Field(default=None, description="Filter by Business Unit")
    main_product: Optional[str] = Field(default=None, description="Filter by Main Product Name")
    product: Optional[str] = Field(default=None, description="Filter by Product (Main_Product_Name)")
    product_item: Optional[str] = Field(default=None, description="Filter by Product Item Name")
    customer_id: Optional[str] = Field(default=None, description="Filter by specific Customer ID (disables pagination if provided)")
    customer_name: Optional[str] = Field(default=None, description="Filter by specific Customer Name (disables pagination if provided)")
    sort_by: Optional[str] = Field(default="total_revenue", description="Sort by: total_revenue, product_count, or product_item_count")
    sort_order: Optional[str] = Field(default="desc", description="Sort order: asc or desc")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "page": 1,
                "limit": 500,
                "division": "EMEA",
                "bu": "Cloud",
                "main_product": "Product A",
                "product": "EG Construction Site",
                "product_item": "Byggsøk",
                "customer_id": "12345",
                "customer_name": "Acme Corp",
                "sort_by": "total_revenue",
                "sort_order": "desc"
            }
        }
    )