from pydantic import BaseModel
from typing import Optional,List,Tuple
from enum import Enum

class CaseMetricType(str, Enum):
    Status = "Status"
    CaseType = "CaseType"
    ServiceBusinessUnit = "ServiceBusinessUnit"
    Opened_YYYYMM = "Opened_YYYYMM"
    Resolved_YYYYMM = "Resolved_YYYYMM"
    ContactChannel = "ContactChannel"
    CaseNumber = "CaseNumber"
    SalesItemName = "SalesItemName"
    AccountName = "AccountName"

class CaseStatusFilter(BaseModel):
    """
    Optional filters for status distribution.
    Supports equality, list (IN clause), and range (tuple).
    Example:
        {
            "Status": ["Open", "Pending"],
            "CaseType": "Technical",
            "Opened_YYYYMM": [202401, 202412]
        }
    """
    Status: Optional[List[str]] = None
    CaseType: Optional[List[str]] = None
    ServiceBusinessUnit: Optional[List[str]] = None
    Opened_YYYYMM: Optional[List[int]] = None  # tuple/range as list,
    Resolved_YYYYMM: Optional[List[int]] = None  # tuple/range as list
    ContactChannel: Optional[List[str]] = None
    CaseNumber: Optional[List[str]] = None
    SalesItemName: Optional[List[str]] = None
    AccountName: Optional[List[str]] = None

class CaseMetricResponse(BaseModel):
    metric_type: str      # status | channel | product_item_name | etc
    metric_value: str     # Open | Email | CRM Plus
    case_count: int

class MetricData(BaseModel):
    metric_value: str
    case_count: int

class CaseMetricGroupedResponse(BaseModel):
    metric_type: str
    data: List[MetricData]