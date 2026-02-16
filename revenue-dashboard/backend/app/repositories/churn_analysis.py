from typing import List, Optional, Dict, Any
from sqlalchemy import select, func, case, and_,cast,Numeric,Integer
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.exc import SQLAlchemyError
from ..models.ml_layer import SubscriptionRevenueLabeled
from ..schemas.churn_analysis import ChurnMetricResponse
from .queries import CHURN_LEVEL_MAP,CHURN_METRIC_MAP


class ChurnMetricRepository:

    @classmethod
    async def get_churn_metrics(
            cls,
            db: AsyncSession,
            level: str,
            metric_column: List[str],
            filters: Optional[Dict[str, Any]] = None,
    ) -> List[ChurnMetricResponse]:

        try:
            filters = filters or {}

            if level not in CHURN_LEVEL_MAP:
                raise ValueError(f"Invalid level: {level}")

            # ---------------------------------------------------
            # STEP 1: DISTINCT SUBQUERY (MANDATORY)
            # ---------------------------------------------------
            distinct_query = (
                select(
                    SubscriptionRevenueLabeled.Business_Unit,
                    SubscriptionRevenueLabeled.Main_Product_Name,
                    SubscriptionRevenueLabeled.Sub_Product_Name,
                    SubscriptionRevenueLabeled.Product_Item_Name,
                    SubscriptionRevenueLabeled.Customer,
                    SubscriptionRevenueLabeled.Customer_Country_Code,
                    SubscriptionRevenueLabeled.Churn_Status,
                    cast(SubscriptionRevenueLabeled.Churn_Month, Integer).label("Churn_Month")
                )
                .distinct()
            )

            # Apply dynamic filters
            conditions = []
            for col_name, value in filters.items():
                column_attr = getattr(SubscriptionRevenueLabeled, col_name, None)
                if not column_attr:
                    continue

                if isinstance(value, list) and len(value) == 2 and col_name in ["Month", "Churn_Month"]:
                    # Cast to Integer for BETWEEN comparison (both Month and Churn_Month are TEXT in database)
                    conditions.append(cast(column_attr, Integer).between(value[0], value[1]))
                elif isinstance(value, list):
                    conditions.append(column_attr.in_(value))
                else:
                    conditions.append(column_attr == value)

            if conditions:
                distinct_query = distinct_query.where(and_(*conditions))

            distinct_subq = distinct_query.subquery("distinct_data")

            # ---------------------------------------------------
            # STEP 2: AGGREGATIONS
            # ---------------------------------------------------
            churned_customers = func.count(
                case((distinct_subq.c.Churn_Status == "Churned", 1))
            )
            active_customers = func.count(
                case((distinct_subq.c.Churn_Status == "Active", 1))
            )

            total_customers = func.count(distinct_subq.c.Customer)

            churn_rate = func.round(
                cast(
                    (churned_customers * 100.0) / func.nullif(total_customers, 0),
                    Numeric
                ),
                2
            )

            active_rate = func.round(
                cast(
                    (active_customers * 100.0) / func.nullif(total_customers, 0),
                    Numeric
                ),
                2
            )

            select_columns = [
                churned_customers.label("churned_customers"),
                active_customers.label("active_customers"),
                total_customers.label("total_customers"),
                churn_rate.label("churn_rate_percent"),
                active_rate.label("active_customer_percent")
            ]

            level_column = CHURN_LEVEL_MAP[level]
            grouped_columns = []  # Renamed for clarity

            # Build metric columns from subquery
            if metric_column:
                for metric in metric_column:
                    check_metric = CHURN_METRIC_MAP.get(metric)
                    if check_metric:
                        # Get the column name from the model column
                        metric_col_name = check_metric.key
                        # Get the corresponding column from the subquery
                        subq_metric_col = getattr(distinct_subq.c, metric_col_name)
                        select_columns.append(subq_metric_col.label(metric))
                        grouped_columns.append(subq_metric_col)

            # ---------------------------------------------------
            # STEP 3: HANDLE OVERALL VS GROUPED
            # ---------------------------------------------------
            if level_column is None and len(grouped_columns) == 0:
                # Pure overall - no grouping
                query = select(*select_columns).select_from(distinct_subq)

            elif level_column is None and len(grouped_columns) > 0:
                # Group by metrics only
                query = (
                    select(*select_columns)
                    .select_from(distinct_subq)
                    .group_by(*grouped_columns)
                )

            elif level_column is not None and len(grouped_columns) == 0:
                # Group by level only
                level_subq_col = getattr(distinct_subq.c, level_column.key)
                select_columns.insert(0, level_subq_col.label(level))
                query = (
                    select(*select_columns)
                    .select_from(distinct_subq)
                    .group_by(level_subq_col)
                )

            else:
                # Group by both level and metrics
                level_subq_col = getattr(distinct_subq.c, level_column.key)
                select_columns.insert(0, level_subq_col.label(level))
                all_group_cols = [level_subq_col] + grouped_columns
                query = (
                    select(*select_columns)
                    .select_from(distinct_subq)
                    .group_by(*all_group_cols)
                )

            result = await db.execute(query)
            rows = result.mappings().all()

            return rows

        except SQLAlchemyError as db_error:
            print(f"[CHURN ERROR] SQLAlchemyError: {str(db_error)}")
            print(f"[CHURN ERROR] Error type: {type(db_error)}")
            import traceback
            traceback.print_exc()
            raise RuntimeError("Database error while fetching churn metrics") from db_error

        except Exception as e:
            print(f"[CHURN ERROR] Exception: {str(e)}")
            print(f"[CHURN ERROR] Error type: {type(e)}")
            import traceback
            traceback.print_exc()
            raise RuntimeError("Unexpected error while fetching churn metrics") from e