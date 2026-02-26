from __future__ import annotations
from pydantic import BaseModel,Field
from typing import Optional, Any,List
from enum import Enum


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


class GroupByOption(str, Enum):
    country = "country"
    country_division="country_division"
    country_bu = "country_bu"
    country_main_product = "country_main_product"
    country_sub_product = "country_sub_product"
    country_product_item = "country_product_item"


class GeographicReportRequest(BaseModel):
    """Input schema for a geographic report query."""

    group_by: GroupByOption = Field(
        GroupByOption.country,
        description=(
            "Dimension to group by. One of: country, country_bu, "
            "country_main_product, country_sub_product, country_product_item."
        ),
    )
    month_from: Optional[int] = Field(
        None,
        description="Start of month range filter (1 = January … 12 = December).",
    )
    month_to: Optional[int] = Field(
        None,
        description="End of month range filter (1 = January … 12 = December).",
    )

    division: Optional[str] = Field(
        None,
        description="Optional Division filter.",
    )

    bu: Optional[str] = Field(
        None,
        description="Optional Business Unit filter.",
    )
    product: Optional[str] = Field(
        None,
        description="Optional Main Product Name filter.",
    )
    product_item: Optional[str] = Field(
        None,
        description="Optional Product Item Name filter.",
    )




class GeographicReportRow(BaseModel):
    """
    Output schema – all dimension fields are Optional because
    not every grouping returns every column.
    """

    Customer_Country_Code: Optional[str] = None
    Division:Optional[str]=None
    Business_Unit: Optional[str] = None
    Main_Product_Name: Optional[str] = None
    Sub_Product_Name: Optional[str] = None
    Product_Item_Name: Optional[str] = None
    customer_count: int

    model_config = {"from_attributes": True}