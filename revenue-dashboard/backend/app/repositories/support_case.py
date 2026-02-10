import logging
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Optional, Dict, Any
from ..models.bronze_layer import CaseData
from ..schemas.support_case import CaseMetricResponse

logger = logging.getLogger(__name__)

class CaseQueryManager:

    @classmethod
    async def get_case_statistics(
        cls,
        db: AsyncSession,
        metric_name: str,
        filters: Optional[Dict[str, Any]] = None
    ):
        try:
            logger.info("Fetching case statistics for metric: %s", metric_name)

            metric_column = getattr(CaseData, metric_name)

            query = select(
                metric_column.label("metric_value"),
                func.count(CaseData.CaseNumber).label("case_count")
            )

            if filters:
                logger.info("Applying filters: %s", filters)

                for col_name, value in filters.items():
                    column_attr = getattr(CaseData, col_name)

                    # Range filter (e.g. YYYYMM)
                    if isinstance(value, tuple) and len(value) == 2:
                        logger.info(
                            "Applying range filter on %s: %s to %s",
                            col_name, value[0], value[1]
                        )
                        query = query.where(column_attr.between(value[0], value[1]))

                    # IN clause
                    elif isinstance(value, list):
                        logger.info(
                            "Applying IN filter on %s: %s",
                            col_name, value
                        )
                        query = query.where(column_attr.in_(value))

                    # Equality
                    else:
                        logger.info(
                            "Applying equality filter on %s: %s",
                            col_name, value
                        )
                        query = query.where(column_attr == value)

            query = query.group_by(metric_column)

            logger.info("Executing case statistics query")
            result = await db.execute(query)
            rows = result.all()

            logger.info("Query returned %d rows", len(rows))

            return [
                CaseMetricResponse(
                    metric_type=metric_name,
                    metric_value=str(r.metric_value),
                    case_count=int(r.case_count or 0)
                )
                for r in rows
            ]

        except Exception as e:
            logger.exception(
                "Error while fetching case statistics for metric: %s",
                metric_name
            )
            raise e
