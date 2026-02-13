from typing import List, Optional, Dict, Any
from sqlalchemy import select, func, case, and_, Float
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
            group_by_cols = list(dict.fromkeys(group_by_cols))

            # -------------------------
            # Apply dynamic filters
            # -------------------------
            conditions = []
            for col_name, value in filters.items():
                column_attr = getattr(SubscriptionRevenueMV, col_name, None)
                if not column_attr:
                    continue

                if isinstance(value, list) and len(value) == 2 and col_name in ['churn_month', 'date_key']:
                    conditions.append(column_attr.between(value[0], value[1]))
                elif isinstance(value, list):
                    conditions.append(column_attr.in_(value))
                else:
                    conditions.append(column_attr == value)

            # -------------------------
            # STEP 1: Deduplicate using DISTINCT on key columns
            # -------------------------
            dedup_columns = [getattr(SubscriptionRevenueMV, col) for col in group_by_cols]

            # SELECT DISTINCT bu_name, customer_key, churn_month, churn_status
            # This automatically deduplicates customers across date_key
            dedup_subquery = select(
                *dedup_columns,
                SubscriptionRevenueMV.customer_key,
                SubscriptionRevenueMV.churn_month,
                SubscriptionRevenueMV.churn_status,
            ).distinct()

            # Only include records with revenue (active periods)
            # OR records where churn_month is set (to capture churn event)
            dedup_subquery = dedup_subquery.where(
                and_(
                    SubscriptionRevenueMV.revenue.isnot(None),
                    *conditions
                ) if conditions else SubscriptionRevenueMV.revenue.isnot(None)
            )

            dedup_subquery = dedup_subquery.subquery('deduped')

            # -------------------------
            # STEP 2: Aggregate on deduplicated data
            # -------------------------
            dimension_columns = [getattr(dedup_subquery.c, col) for col in group_by_cols]

            # Count churned customers (where churn_month is not null)
            churned_count = func.count(
                case(
                    (dedup_subquery.c.churn_month.isnot(None), dedup_subquery.c.customer_key),
                    else_=None
                )
            ).label("Churned_Count")

            # Count total customers
            total_customers = func.count(dedup_subquery.c.customer_key).label("Total_Customers")

            # Calculate churn rate
            churn_rate = (
                    func.cast(churned_count, Float) /
                    func.nullif(func.cast(total_customers, Float), 0)
            ).label("Churn_Rate")

            # Build final query
            query = select(
                *dimension_columns,
                churned_count,
                churn_rate,
                total_customers
            ).group_by(*dimension_columns)

            result = await db.execute(query)
            rows = result.mappings().all()
            return [ChurnMetricResponse(**row) for row in rows]

        except Exception as e:
            raise e