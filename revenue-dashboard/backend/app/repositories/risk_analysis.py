from ..models.ml_layer import RFChurnPrediction
from ..schemas.churn_analysis import ChurnRiskResponse
from typing import Dict, Any, List, Optional, Set
from sqlalchemy import select, func, distinct, and_
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.exc import SQLAlchemyError
import logging

logger = logging.getLogger(__name__)




class RiskAnalysisRepository:
    # Whitelist of allowed filter columns for security
    ALLOWED_FILTER_COLUMNS: Set[str] = {
        "Division",
        "Business_Unit",
        "Main_Product_Name",
        "Sub_Product_Name",
        "Product_Item_Name",
        "Risk_Score_Category",
        "Customer",
        "Month",

    }

    @classmethod
    async def get_risk_bucket(
            cls,
            db: AsyncSession,
            filters: Optional[Dict[str, Any]] = None,
    ) -> List[ChurnRiskResponse]:
        """
        Retrieve churn risk data aggregated by product hierarchy and risk category.

        Args:
            db: Active database session
            filters: Optional filters where keys are column names and values can be:
                    - Single value for exact match
                    - List of 2 items for BETWEEN range
                    - List of multiple items for IN clause

        Returns:
            List of ChurnRiskResponse objects with aggregated customer counts

        Raises:
            ValueError: If invalid filter columns are provided
            RuntimeError: If database operation fails
        """
        try:
            filters = filters or {}

            # Validate filter columns for security
            invalid_columns = set(filters.keys()) - cls.ALLOWED_FILTER_COLUMNS
            if invalid_columns:
                raise ValueError(
                    f"Invalid filter columns: {invalid_columns}. "
                    f"Allowed columns: {cls.ALLOWED_FILTER_COLUMNS}"
                )

            # ---------------------------------------------------
            # STEP 1: BASE QUERY
            # ---------------------------------------------------
            query = select(
                RFChurnPrediction.Division,
                RFChurnPrediction.Business_Unit,
                RFChurnPrediction.Main_Product_Name,
                RFChurnPrediction.Sub_Product_Name,
                RFChurnPrediction.Product_Item_Name,
                RFChurnPrediction.Risk_Score_Category,
                func.count(distinct(RFChurnPrediction.Customer)).label("customer_count")
            )

            # ---------------------------------------------------
            # STEP 2: APPLY DYNAMIC FILTERS
            # ---------------------------------------------------
            conditions = cls._build_filter_conditions(filters)

            if conditions:
                query = query.where(and_(*conditions))

            # ---------------------------------------------------
            # STEP 3: GROUP BY
            # ---------------------------------------------------
            query = query.group_by(
                RFChurnPrediction.Division,
                RFChurnPrediction.Business_Unit,
                RFChurnPrediction.Main_Product_Name,
                RFChurnPrediction.Sub_Product_Name,
                RFChurnPrediction.Product_Item_Name,
                RFChurnPrediction.Risk_Score_Category,
            )

            # Use proper logging instead of print
            logger.debug(f"Executing risk bucket query with filters: {filters}")

            result = await db.execute(query)
            rows = result.mappings().all()

            # Convert to Pydantic models for validation
            return [ChurnRiskResponse(**dict(row)) for row in rows]


        except ValueError as val_error:
            # Re-raise validation errors
            logger.error(f"Validation error in get_risk_bucket: {val_error}")
            raise

        except SQLAlchemyError as db_error:
            logger.error(
                f"Database error in get_risk_bucket: {db_error}",
                exc_info=True
            )
            raise RuntimeError(
                f"Database error while fetching churn data: {str(db_error)}"
            ) from db_error

        except Exception as e:
            logger.error(
                f"Unexpected error in get_risk_bucket: {e}",
                exc_info=True
            )
            raise RuntimeError(
                f"Unexpected error while fetching churn data: {str(e)}"
            ) from e

    @classmethod
    def _build_filter_conditions(cls, filters: Dict[str, Any]) -> List:
        """
        Build SQLAlchemy filter conditions from a dictionary.

        Args:
            filters: Dictionary of column names to filter values

        Returns:
            List of SQLAlchemy condition objects
        """
        conditions = []

        for col_name, value in filters.items():
            column_attr = getattr(RFChurnPrediction, col_name, None)

            # This should never happen due to whitelist validation, but defensive check
            if column_attr is None:
                logger.warning(f"Column {col_name} not found on model, skipping")
                continue

            # BETWEEN filter (range) - exactly 2 items
            if isinstance(value, list) and len(value) == 2:
                conditions.append(column_attr.between(value[0], value[1]))

            # IN filter - list with != 2 items
            elif isinstance(value, list):
                if not value:  # Empty list
                    logger.warning(f"Empty list provided for {col_name}, skipping")
                    continue
                conditions.append(column_attr.in_(value))

            # Exact match
            elif value is not None:  # Skip None values
                conditions.append(column_attr == value)

        return conditions

    @classmethod
    async def get_risk_predictions_paginated(
            cls,
            db: AsyncSession,
            division: list | None = None,
            business_unit: list | None = None,
            main_product_name: list | None = None,
            sub_product_name: list | None = None,
            country:list|None=None,
            offset: int = 0,
            limit: int = 50,
    ):
        """
        Fetch distinct churn predictions with pagination and filters
        """

        try:
            # -----------------------------------------
            # Base Query (DISTINCT selection)
            # -----------------------------------------
            base_query =  select(
                RFChurnPrediction.Division,
                RFChurnPrediction.Business_Unit,
                RFChurnPrediction.Main_Product_Name,
                RFChurnPrediction.Sub_Product_Name,
                RFChurnPrediction.Product_Item_Name,
                RFChurnPrediction.Risk_Score_Category,
                RFChurnPrediction.Customer_Country_Code,
                RFChurnPrediction.Customer,
                RFChurnPrediction.Customer_Name,
                RFChurnPrediction.Churn_Probability
            ).distinct()

            conditions = []
            if division:
                conditions.append(
                    RFChurnPrediction.Division.in_(division)
                )

            if business_unit:
                conditions.append(
                    RFChurnPrediction.Business_Unit.in_(business_unit)
                )

            if main_product_name:
                conditions.append(
                    RFChurnPrediction.Main_Product_Name.in_(main_product_name)
                )

            if sub_product_name:
                conditions.append(
                    RFChurnPrediction.Sub_Product_Name.in_(sub_product_name)
                )
            if country:
                conditions.append(
                    RFChurnPrediction.Customer_Country_Code.in_(country)
                )

            if conditions:
                base_query = base_query.where(and_(*conditions))
            
            # -----------------------------------------
            # Order by Churn Probability (descending)
            # -----------------------------------------
            base_query = base_query.order_by(RFChurnPrediction.Churn_Probability.desc())

            # -----------------------------------------
            # Total Count (same pattern as your example)
            # -----------------------------------------
            count_query = select(func.count()).select_from(
                base_query.subquery()
            )

            total_result = await db.execute(count_query)
            total = total_result.scalar()

            # -----------------------------------------
            # Apply Pagination
            # -----------------------------------------
            paginated_query = base_query.offset(offset).limit(limit)

            result = await db.execute(paginated_query)
            items = result.mappings().all()

            return {"total": total, "items": items}

        except SQLAlchemyError as e:
            logger.error(f"Failed to fetch paginated risk predictions: {e}")
            raise e