import logging
from typing import List, Optional

from sqlalchemy import select, delete,func,between
from sqlalchemy.ext.asyncio import AsyncSession

from ..models.silver_layer import DimGeography
from ..models.gold_layer import MVSubscriptionUserBase
from ..schemas.dim_geography import DimGeographyBase, DimGeographyCreate,GeographicReportRow,GroupByOption

# Columns to include in the outer GROUP BY for each aggregation level
GROUP_BY_COLUMN_MAP = {
    GroupByOption.country: [
        MVSubscriptionUserBase.Customer_Country_Code,
    ],
GroupByOption.country_division: [
        MVSubscriptionUserBase.Customer_Country_Code,
        MVSubscriptionUserBase.Division,
    ],
    GroupByOption.country_bu: [
        MVSubscriptionUserBase.Customer_Country_Code,
        MVSubscriptionUserBase.Business_Unit,
    ],
    GroupByOption.country_main_product: [
        MVSubscriptionUserBase.Customer_Country_Code,
        MVSubscriptionUserBase.Main_Product_Name,
    ],
    GroupByOption.country_sub_product: [
        MVSubscriptionUserBase.Customer_Country_Code,
        MVSubscriptionUserBase.Sub_Product_Name,
    ],
    GroupByOption.country_product_item: [
        MVSubscriptionUserBase.Customer_Country_Code,
        MVSubscriptionUserBase.Product_Item_Name,
    ],
}

# All columns needed in the base subquery SELECT so outer query can reference them
OUTER_COLUMN_NAMES = {
    GroupByOption.country: ["Customer_Country_Code"],
    GroupByOption.country_division:["Customer_Country_Code", "Division"],
    GroupByOption.country_bu: ["Customer_Country_Code", "Business_Unit"],
    GroupByOption.country_main_product: ["Customer_Country_Code", "Main_Product_Name"],
    GroupByOption.country_sub_product: ["Customer_Country_Code", "Sub_Product_Name"],
    GroupByOption.country_product_item: ["Customer_Country_Code", "Product_Item_Name"],
}


class DimGeographyRepository:

    @classmethod
    async def get_all_geographies(
        cls, db: AsyncSession
    ) -> List[DimGeographyBase]:
        """
        Fetch all geographies
        """
        try:
            result = await db.execute(select(DimGeography))
            return result.scalars().all()
        except Exception as e:
            logging.error(f"Failed to fetch geographies: {e}")
            return []

    @classmethod
    async def get_geography_by_code(
        cls, db: AsyncSession, country_code: str
    ) -> Optional[DimGeographyBase]:
        """
        Fetch a single geography by country_code
        """
        try:
            result = await db.execute(
                select(DimGeography)
                .where(DimGeography.country_code == country_code)
            )
            return result.scalars().first()
        except Exception as e:
            logging.error(
                f"Failed to fetch geography {country_code}: {e}"
            )
            return None

    @classmethod
    async def create_geography(
        cls, db: AsyncSession, geography: DimGeographyCreate
    ) -> Optional[DimGeographyBase]:
        """
        Create a new geography
        """
        try:
            new_geo = DimGeography(**geography.model_dump())
            db.add(new_geo)
            await db.commit()
            await db.refresh(new_geo)
            return new_geo
        except Exception as e:
            logging.error(
                f"Failed to create geography {geography.country_code}: {e}"
            )
            await db.rollback()
            return None

    @classmethod
    async def delete_geography(
        cls, db: AsyncSession, country_code: str
    ) -> bool:
        """
        Delete geography by country_code
        """
        try:
            await db.execute(
                delete(DimGeography)
                .where(DimGeography.country_code == country_code)
            )
            await db.commit()
            return True
        except Exception as e:
            logging.error(
                f"Failed to delete geography {country_code}: {e}"
            )
            await db.rollback()
            return False

    @classmethod
    async def get_geographic_data(
            cls,
            db: AsyncSession,
            group_by: GroupByOption,
            month_from: Optional[int] = None,
            month_to: Optional[int] = None,
            division:Optional[str]=None,
            bu: Optional[str] = None,
            product: Optional[str] = None,
            product_item: Optional[str] = None,
    ) -> List[GeographicReportRow]:
        """
        Two-level aggregation:
          1. Inner subquery — always groups by all dimensions down to Product_Item_Name
             and counts DISTINCT customers per product item (with optional filters).
          2. Outer query — groups by the requested level and SUMs the inner customer_count,
             so we never double-count customers across product items.
        Raises exception on failure — caller is responsible for handling it.
        """
        division = str(division) if division is not None else None
        bu = str(bu) if bu is not None else None
        product = str(product) if product is not None else None
        product_item = str(product_item) if product_item is not None else None

        # ------------------------------------------------------------------
        # 1. Base subquery: distinct customer count at product_item level
        # ------------------------------------------------------------------
        base_columns = [
            MVSubscriptionUserBase.Customer_Country_Code,
            MVSubscriptionUserBase.Division,
            MVSubscriptionUserBase.Business_Unit,
            MVSubscriptionUserBase.Main_Product_Name,
            MVSubscriptionUserBase.Sub_Product_Name,
            MVSubscriptionUserBase.Product_Item_Name,
        ]

        inner_stmt = select(
            *base_columns,
            func.count(
                func.distinct(MVSubscriptionUserBase.Customer)
            ).label("customer_count"),
        )

        # Apply all filters on the inner query
        if month_from is not None and month_to is not None:
            inner_stmt = inner_stmt.where(
                between(MVSubscriptionUserBase.Month, month_from, month_to)
            )
        elif month_from is not None:
            inner_stmt = inner_stmt.where(MVSubscriptionUserBase.Month >= month_from)
        elif month_to is not None:
            inner_stmt = inner_stmt.where(MVSubscriptionUserBase.Month <= month_to)
        if division is not None:
            inner_stmt = inner_stmt.where(MVSubscriptionUserBase.Division == division)
        if bu is not None:
            inner_stmt = inner_stmt.where(MVSubscriptionUserBase.Business_Unit == bu)
        if product is not None:
            inner_stmt = inner_stmt.where(MVSubscriptionUserBase.Main_Product_Name == product)
        if product_item is not None:
            inner_stmt = inner_stmt.where(MVSubscriptionUserBase.Product_Item_Name == product_item)

        inner_stmt = inner_stmt.group_by(*base_columns)

        subquery = inner_stmt.subquery()

        # ------------------------------------------------------------------
        # 2. Outer query: sum inner customer_count at the requested level
        # ------------------------------------------------------------------
        outer_col_names = OUTER_COLUMN_NAMES[group_by]
        outer_columns = [subquery.c[col] for col in outer_col_names]

        outer_stmt = (
            select(
                *outer_columns,
                func.sum(subquery.c.customer_count).label("customer_count"),
            )
            .group_by(*outer_columns)
            .order_by(*outer_columns)
        )

        result = await db.execute(outer_stmt)
        rows = result.mappings().all()
        return [GeographicReportRow(**row) for row in rows]
