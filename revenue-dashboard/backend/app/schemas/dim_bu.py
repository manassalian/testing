from pydantic import BaseModel
from typing import Optional,Generic, TypeVar,Any




class ResponseModel(BaseModel):
    status: int
    message: str
    data: Optional[Any] = None
    error: Optional[str] = None
    model_config = {
        "extra": "forbid",  # optional, forbids unknown fields
        "exclude_none": True  # <-- important! excludes None fields in output
    }


# -------------------------------
# Base schema (used for reading)
# -------------------------------
class DimBUBase(BaseModel):
    bu_id: str
    div_id: str
    bu_name: str

    model_config = {
        "from_attributes": True
    }

# -------------------------------
# Create schema (used for POST)
# -------------------------------
class DimBUCreate(BaseModel):
    bu_id: str
    div_id: str
    bu_name: str


# -------------------------------
# Update schema (used for PATCH/PUT)
# -------------------------------
class DimBUUpdate(BaseModel):
    div_id: Optional[str] = None
    bu_name: Optional[str] = None

class BUResponse(BaseModel):
    bu_id: str
    bu_name: Optional[str]

    model_config = {
        "from_attributes": True
    }
