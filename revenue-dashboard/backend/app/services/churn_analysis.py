from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from ..repositories.churn_analysis import ChurnAnalyticsRepository
from ..schemas.churn_analysis import ChurnMetricResponse
from typing import Optional,Dict,Any

class ChurnAnalyticsService:

    @staticmethod
    async def get_churn_metrics(
            db: AsyncSession,
            level: str,
            extra_dimensions: Optional[List[str]] = None,
            filters: Optional[Dict[str, Any]] = None
    ) -> List[ChurnMetricResponse]:
        return await ChurnAnalyticsRepository.get_churn_metrics(
            db=db,
            level=level,
            extra_dimensions=extra_dimensions,
            filters=filters
        )