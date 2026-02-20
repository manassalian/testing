from pydantic import BaseModel
from typing import Optional,List,Tuple
from enum import Enum

class CaseMetricType(str, Enum):
    Status = "Status"
    CaseType = "CaseType"
    Division="Division"
    ServiceBusinessUnit = "ServiceBusinessUnit"
    Opened_YYYYMM = "Opened_YYYYMM"
    Resolved_YYYYMM = "Resolved_YYYYMM"
    ContactChannel = "ContactChannel"
    CaseNumber = "CaseNumber"
    SalesItemName = "SalesItemName"
    AccountName = "AccountName"

class CaseStatusFilter(BaseModel):
    """
    Optional filters for case metrics.
    Supports:
    - List → IN clause
    - 2-value list → range (BETWEEN)
    """

    Status: Optional[List[str]] = None
    CaseType: Optional[List[str]] = None
    Division:Optional[List[str]]=None
    ServiceBusinessUnit: Optional[List[str]] = None
    MainProductName: Optional[List[str]] = None
    SubProductName: Optional[List[str]] = None
    ProductItemName: Optional[List[str]] = None   
    Opened_YYYYMM: Optional[List[int]] = None
    Resolved_YYYYMM: Optional[List[int]] = None
    ContactChannel: Optional[List[str]] = None
    CaseNumber: Optional[List[str]] = None
    SalesItemName: Optional[List[str]] = None
    Account_Name: Optional[List[str]] = None

    model_config = {
        "extra": "ignore"
    }

class CaseMetricResponse(BaseModel):
    status: Optional[str] = None
    contact_channel: Optional[str] = None
    case_type:Optional[str]=None
    opened_yyyymm:Optional[int]=None
    resolved_yyyymm: Optional[int] = None
    division:Optional[str]=None
    bu: Optional[str] = None
    main_product: Optional[str] = None
    sub_product: Optional[str] = None
    product_item: Optional[str] = None
    total_support_tickets: int
    resolved_tickets: Optional[int] = None
    resolution_rate_percent: Optional[float] = None

    model_config = {
        "extra": "ignore",
        "populate_by_name": True,
        "ser_json_exclude_none": True
    }