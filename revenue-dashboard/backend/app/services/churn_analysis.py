from ..repositories.churn_analysis import ChurnMetricRepository
from ..schemas.churn_analysis import ChurnMetricResponse
from typing import Dict, Any, Optional, List
from sqlalchemy.ext.asyncio import AsyncSession


class ChurnMetricService:

    @staticmethod
    async def get_churn_metrics(
        db: AsyncSession,
        level: str,
        extra_dimensions:List[str],
        filters: Optional[Dict[str, Any]] = None,
    ) -> List[ChurnMetricResponse]:

        rows = await ChurnMetricRepository.get_churn_metrics(
            db=db,
            level=level,
            metric_column=extra_dimensions,
            filters=filters,
        )

        return [ChurnMetricResponse(**row) for row in rows]

    @staticmethod
    async def get_churn_rate(
            db: AsyncSession,
            level: str,
            filters: Optional[Dict[str, Any]] = None,
    ):
        return await ChurnMetricRepository.get_churn_rate(
            db=db,
            level=level,
            filters=filters,
        )
