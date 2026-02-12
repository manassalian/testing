from typing import List, Optional, Dict, Any
from sqlalchemy import select, func, case, and_,Float
from sqlalchemy.ext.asyncio import AsyncSession
from ..models.gold_layer import SubscriptionRevenueMV
from ..schemas.churn_analysis import ChurnMetricResponse
from .queries import CHURN_LEVEL_DIMENSIONS


class ChurnAnalyticsRepository:

    @classmethod
    async def get_churn_metrics(
            cls,
            db: AsyncSession,
            level: str,
            extra_dimensions: Optional[List[str]] = None,
            filters: Optional[Dict[str, Any]] = None,
    ) -> List[ChurnMetricResponse]:

        try:
            filters = filters or {}
            extra_dimensions = extra_dimensions or []

            if level not in CHURN_LEVEL_DIMENSIONS:
                raise ValueError(f"Invalid level: {level}")

            # -------------------------
            # Group by columns
            # -------------------------
            group_by_cols = CHURN_LEVEL_DIMENSIONS[level] + extra_dimensions
            # Remove duplicates if any
            group_by_cols = list(dict.fromkeys(group_by_cols))

            dimension_columns = [getattr(SubscriptionRevenueMV, col) for col in group_by_cols]

            # -------------------------
            # Churn label + aggregations
            # -------------------------
            # Count distinct churned customers
            churned_count = func.count(func.distinct(
                case(
                    (SubscriptionRevenueMV.churn_status == 'Churned', SubscriptionRevenueMV.customer_key),
                    else_=None
                )
            )).label("Churned_Count")

            # Count distinct total customers
            total_customers = func.count(func.distinct(SubscriptionRevenueMV.customer_key)).label("Total_Customers")

            # Calculate churn rate (cast to float for proper division)
            churn_rate = (
                    func.cast(churned_count, Float) /
                    func.nullif(func.cast(total_customers, Float), 0)
            ).label("Churn_Rate")

            query = select(
                *dimension_columns,
                churned_count,
                churn_rate,
                total_customers
            )

            # -------------------------
            # Apply dynamic filters
            # -------------------------
            conditions = []
            for col_name, value in filters.items():
                column_attr = getattr(SubscriptionRevenueMV, col_name, None)
                if not column_attr:
                    continue

                if isinstance(value, list) and len(value) == 2 and col_name in ['churn_month','date_key']:
                    conditions.append(column_attr.between(value[0], value[1]))
                elif isinstance(value, list):
                    conditions.append(column_attr.in_(value))
                else:
                    conditions.append(column_attr == value)

            if conditions:
                query = query.where(and_(*conditions))

            # -------------------------
            # Apply GROUP BY
            # -------------------------
            if dimension_columns:
                query = query.group_by(*dimension_columns)

            result = await db.execute(query)
            rows = result.mappings().all()
            return [ChurnMetricResponse(**row) for row in rows]

        except Exception as e:
            raise e
