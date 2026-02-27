from typing import List, Optional, Dict, Any
from sqlalchemy import select, func, case, and_,cast,Numeric,Integer,distinct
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
                    SubscriptionRevenueLabeled.Division,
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
                    condition = cast(column_attr, Integer).between(value[0], value[1])
                    conditions.append(condition)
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
                    .group_by(*grouped_columns)  # Unpack the list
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

            print("Churn Analysis Query:", query)

            result = await db.execute(query)
            rows = result.mappings().all()

            return rows

        except SQLAlchemyError as db_error:
            raise RuntimeError("Database error while fetching churn metrics") from db_error

        except Exception as e:
            raise RuntimeError("Unexpected error while fetching churn metrics") from e

    @classmethod
    async def get_churn_rate(
            cls,
            db: AsyncSession,
            level: str,
            filters: Optional[Dict[str, Any]] = None,
    ) -> List[Dict[str, Any]]:

        try:
            filters = filters or {}

            if level not in CHURN_LEVEL_MAP:
                raise ValueError(f"Invalid level: {level}")

            level_column = CHURN_LEVEL_MAP[level]

            # ---------------------------------------------------
            # BASE QUERY FOR FILTERING - SPLIT BY SUBQUERY TARGET
            # ---------------------------------------------------
            base_conditions = []  # shared filters (Business_Unit, Product, etc.)
            churned_conditions = []  # only for churned_subq (Churn_Month)
            active_conditions = []  # only for active_subq (Month)

            CHURNED_ONLY_FILTERS = {"Churn_Month"}
            ACTIVE_ONLY_FILTERS = {"Month"}

            ALLOWED_FILTER_COLUMNS = {
                "Division",
                "Business_Unit",
                "Main_Product_Name",
                "Sub_Product_Name",
                "Product_Item_Name",
                "Customer",
                "Month",
                "Churn_Month",
            }

            for col_name, value in filters.items():
                # Reject anything not in the whitelist
                if col_name not in ALLOWED_FILTER_COLUMNS:
                    raise ValueError(f"Invalid filter column: {col_name}")
                column_attr = getattr(SubscriptionRevenueLabeled, col_name, None)
                if not column_attr:
                    continue

                # Build the condition
                if isinstance(value, list) and len(value) == 2 and col_name in ("Churn_Month", "Month"):
                    condition = cast(column_attr, Integer).between(value[0], value[1])
                elif isinstance(value, list):
                    condition = column_attr.in_(value)
                else:
                    condition = column_attr == value

                # Route to the correct condition list
                if col_name in CHURNED_ONLY_FILTERS:
                    churned_conditions.append(condition)
                elif col_name in ACTIVE_ONLY_FILTERS:
                    active_conditions.append(condition)
                else:
                    base_conditions.append(condition)

            # ---------------------------------------------------
            # CTE 1: CHURNED CUSTOMERS (by Churn_Month)
            # ---------------------------------------------------
            churned_query = select(
                cast(SubscriptionRevenueLabeled.Churn_Month, Integer).label("churn_month"),
                SubscriptionRevenueLabeled.Division,
                SubscriptionRevenueLabeled.Business_Unit,
                SubscriptionRevenueLabeled.Main_Product_Name,
                SubscriptionRevenueLabeled.Sub_Product_Name,
                SubscriptionRevenueLabeled.Product_Item_Name,
                SubscriptionRevenueLabeled.Customer,
            ).where(
                SubscriptionRevenueLabeled.Churn_Status == "Churned"
            )

            all_churned_conditions = base_conditions + churned_conditions
            if all_churned_conditions:
                churned_query = churned_query.where(and_(*all_churned_conditions))

            churned_subq = churned_query.subquery("churned_customers")

            # ---------------------------------------------------
            # CTE 2: ACTIVE CUSTOMERS (by Month)
            # ---------------------------------------------------
            active_query = select(
                cast(SubscriptionRevenueLabeled.Month, Integer).label("month"),
                SubscriptionRevenueLabeled.Division,
                SubscriptionRevenueLabeled.Business_Unit,
                SubscriptionRevenueLabeled.Main_Product_Name,
                SubscriptionRevenueLabeled.Sub_Product_Name,
                SubscriptionRevenueLabeled.Product_Item_Name,
                SubscriptionRevenueLabeled.Customer,
            ).where(
                SubscriptionRevenueLabeled.Churn_Status.in_(["Active", "Churned"])
            )

            all_active_conditions = base_conditions + active_conditions
            if all_active_conditions:
                active_query = active_query.where(and_(*all_active_conditions))

            active_subq = active_query.subquery("active_customers")

            # ---------------------------------------------------
            # AGGREGATIONS
            # ---------------------------------------------------
            churned_count = func.count(distinct(churned_subq.c.Customer)).label("churned_count")
            active_count = func.count(distinct(active_subq.c.Customer)).label("active_count")

            # ---------------------------------------------------
            # BUILD FINAL QUERY WITH JOIN
            # ---------------------------------------------------
            if level_column is None:
                # Overall level - no grouping
                churned_agg = (
                    select(
                        churned_subq.c.churn_month,
                        churned_count
                    )
                    .select_from(churned_subq)
                    .group_by(churned_subq.c.churn_month)
                ).subquery("churned_agg")

                active_agg = (
                    select(
                        active_subq.c.month,
                        active_count
                    )
                    .select_from(active_subq)
                    .group_by(active_subq.c.month)
                ).subquery("active_agg")

                query = (
                    select(
                        churned_agg.c.churn_month,
                        churned_agg.c.churned_count,
                        active_agg.c.active_count,
                        func.round(
                            (cast(churned_agg.c.churned_count, Numeric) * 100.0) /
                            func.nullif(cast(active_agg.c.active_count, Numeric), 0),
                            2
                        ).label("churn_rate_percent")
                    )
                    .select_from(
                        churned_agg.outerjoin(
                            active_agg,
                            churned_agg.c.churn_month == active_agg.c.month
                        )
                    )
                    .order_by(churned_agg.c.churn_month)
                )

            else:
                # With business unit or product level grouping
                level_col_churned = getattr(churned_subq.c, level_column.key)
                level_col_active = getattr(active_subq.c, level_column.key)

                churned_agg = (
                    select(
                        churned_subq.c.churn_month,
                        level_col_churned.label(level),
                        churned_count
                    )
                    .select_from(churned_subq)
                    .group_by(churned_subq.c.churn_month, level_col_churned)
                ).subquery("churned_agg")

                active_agg = (
                    select(
                        active_subq.c.month,
                        level_col_active.label(level),
                        active_count
                    )
                    .select_from(active_subq)
                    .group_by(active_subq.c.month, level_col_active)
                ).subquery("active_agg")

                query = (
                    select(
                        churned_agg.c.churn_month,
                        getattr(churned_agg.c, level),
                        churned_agg.c.churned_count,
                        active_agg.c.active_count,
                        func.round(
                            (cast(churned_agg.c.churned_count, Numeric) * 100.0) /
                            func.nullif(cast(active_agg.c.active_count, Numeric), 0),
                            2
                        ).label("churn_rate_percent")
                    )
                    .select_from(
                        churned_agg.outerjoin(
                            active_agg,
                            and_(
                                churned_agg.c.churn_month == active_agg.c.month,
                                getattr(churned_agg.c, level) == getattr(active_agg.c, level)
                            )
                        )
                    )
                    .order_by(churned_agg.c.churn_month, getattr(churned_agg.c, level))
                )

            print("Churn Rate Query:", query)

            result = await db.execute(query)
            return result.mappings().all()

        except SQLAlchemyError as db_error:
            raise RuntimeError(
                "Database error while calculating churn rate"
            ) from db_error

        except Exception as e:
            raise RuntimeError(
                "Unexpected error while calculating churn rate"
            ) from e