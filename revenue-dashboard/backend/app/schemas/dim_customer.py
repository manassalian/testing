from pydantic import BaseModel
from typing import Optional
from uuid import UUID

class DimCustomerBase(BaseModel):
    customer_key: UUID
    customer: Optional[str] = None
    customer_name: Optional[str] = None
    country_code: Optional[str] = None
    is_active: Optional[bool] = None

    model_config = {
        "from_attributes": True  # Pydantic v2 equivalent of orm_mode
    }


class DimCustomerCreate(BaseModel):
    customer: Optional[str] = None
    customer_name: Optional[str] = None
    country_code: Optional[str] = None
    is_active: Optional[bool] = True

    model_config = {
        "from_attributes": True
    }
