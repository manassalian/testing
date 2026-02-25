from pydantic import BaseModel
from typing import Optional,List
from uuid import UUID


class DimProductBase(BaseModel):
    product_key: UUID
    product_name: Optional[str] = None
    sub_product_name: Optional[str] = None
    product_item_name: Optional[str] = None
    is_active: Optional[bool] = None

    model_config = {
        "from_attributes": True  # Equivalent to orm_mode in v1
    }


class DimProductCreate(BaseModel):
    product_name: Optional[str] = None
    sub_product_name: Optional[str] = None
    product_item_name: Optional[str] = None
    is_active: Optional[bool] = True  # default active on creation

    model_config = {
        "from_attributes": True
    }

class ProductResponse(BaseModel):
    product_key: UUID
    product_name: Optional[str]
    sub_product_name: Optional[str]
    product_item_name: Optional[str]

    model_config = {
        "from_attributes": True
    }

class ProductItemSchema(BaseModel):
    product_name: Optional[str]
    product_item_name: Optional[str]

    model_config = {
        "from_attributes": True
    }

class ProductItemsResponseSchema(BaseModel):
    items: List[ProductItemSchema]