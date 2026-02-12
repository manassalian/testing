from pydantic import BaseModel
from typing import Optional, Any


# -------------------------------
# Base schema (used for reading)
# -------------------------------
class DimGeographyBase(BaseModel):
    country_code: str
    country: Optional[str] = None

    model_config = {
        "from_attributes": True
    }


# -------------------------------
# Create schema (used for POST)
# -------------------------------
class DimGeographyCreate(BaseModel):
    country_code: str
    country: Optional[str] = None


# -------------------------------
# Update schema (used for PATCH/PUT)
# -------------------------------
class DimGeographyUpdate(BaseModel):
    country: Optional[str] = None
