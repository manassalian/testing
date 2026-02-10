from pydantic import BaseModel
from typing import Optional, Any


# -------------------------------
# Base schema (used for reading)
# -------------------------------
class DimDivisionBase(BaseModel):
    div_id: str
    division_name: str

    model_config = {
        "from_attributes": True
    }


# -------------------------------
# Create schema (used for POST)
# -------------------------------
class DimDivisionCreate(BaseModel):
    div_id: str
    division_name: str


# -------------------------------
# Update schema (used for PATCH/PUT)
# -------------------------------
class DimDivisionUpdate(BaseModel):
    division_name: Optional[str] = None
