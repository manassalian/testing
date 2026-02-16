import logging
from sqlalchemy import select, func, and_,case,cast,Numeric
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.exc import SQLAlchemyError
from typing import Optional, Dict, Any, List
from ..models.gold_layer import MVCaseData
from ..schemas.support_case import CaseMetricResponse
from .queries import CASE_LEVEL_MAP, CASE_METRIC_MAP


logger = logging.getLogger(__name__)


class CaseMetricRepository:

    @classmethod
    async def get_metric_report(
        cls,
        db: AsyncSession,
        level: str,
        metric_name: Optional[str] = None,
        extra_dimensions: Optional[List[str]] = None,
        filters: Optional[Dict[str, Any]] = None,
    ) -> List[CaseMetricResponse]:

        try:
            filters = filters or {}
            LEVEL_MAP=CASE_LEVEL_MAP
            METRIC_MAP = CASE_METRIC_MAP

            if level not in LEVEL_MAP:
                raise ValueError(f"Invalid level: {level}")

            level_column = LEVEL_MAP[level]

            select_columns = []
            group_columns = []

            # ------------------------------
            # CASE 1: KPI MODE (metric_name is None)
            # ------------------------------
            if metric_name is None:

                total_cases = func.count(MVCaseData.CaseNumber)

                resolved_cases = func.count(
                    case((MVCaseData.Status == "Resolved", 1))
                )

                # Use NULLIF to prevent division by zero when no cases exist
                resolution_rate = func.round(
                    cast(
                        (resolved_cases * 100.0) / func.nullif(total_cases, 0),
                        Numeric
                    ),
                    2
                )

                # Add grouping column if not overall
                if level_column is not None:
                    select_columns.append(level_column.label(level))
                    group_columns.append(level_column)

                select_columns.extend([
                    total_cases.label("total_support_tickets"),
                    resolved_cases.label("resolved_tickets"),
                    resolution_rate.label("resolution_rate_percent"),
                ])

            # ------------------------------
            # CASE 2: DIMENSION MODE
            # ------------------------------
            else:
                if metric_name not in METRIC_MAP:
                    raise ValueError(f"Invalid metric_name: {metric_name}")

                metric_column = METRIC_MAP[metric_name]

                select_columns.append(metric_column.label(metric_name))
                group_columns.append(metric_column)

                # Add extra dimensions (e.g., status when grouping by opened_yyyymm)
                if extra_dimensions:
                    for dim_name in extra_dimensions:
                        if dim_name not in METRIC_MAP:
                            raise ValueError(f"Invalid extra_dimension: {dim_name}")
                        dim_column = METRIC_MAP[dim_name]
                        select_columns.append(dim_column.label(dim_name))
                        group_columns.append(dim_column)

                if level_column is not None:
                    select_columns.append(level_column.label(level))
                    group_columns.append(level_column)

                select_columns.append(
                    func.count(MVCaseData.CaseNumber).label("total_support_tickets")
                )

            query = select(*select_columns)

            # Apply filters
            conditions = []
            for col_name, value in filters.items():
                column_attr = getattr(MVCaseData, col_name, None)
                if not column_attr:
                    continue

                if isinstance(value, list) and len(value) == 2 and col_name in ["Opened_YYYYMM", "Resolved_YYYYMM"]:
                    conditions.append(column_attr.between(value[0], value[1]))
                elif isinstance(value, list):
                    conditions.append(column_attr.in_(value))
                else:
                    conditions.append(column_attr == value)

            if conditions:
                query = query.where(and_(*conditions))

            if group_columns:
                query = query.group_by(*group_columns)

            print("Query Used:",query)

            result = await db.execute(query)
            rows = result.mappings().all()

            return [CaseMetricResponse(**row) for row in rows]

        except SQLAlchemyError as db_error:
            logger.exception("Database error while fetching case metrics")
            raise RuntimeError("Database error occurred while fetching case metrics") from db_error

        except Exception as e:
            logger.exception("Unexpected error in CaseMetricRepository")
            raise RuntimeError("Unexpected error while fetching case metrics") from e
