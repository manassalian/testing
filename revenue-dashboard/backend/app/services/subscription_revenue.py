from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from ..repositories.subscription_revenue import (
    SubscriptionRevenueRepository,
)
from ..schemas.subscription_revenue import RevenueMetricRequest, RevenueMetricResponse


class SubscriptionRevenueService:

    @staticmethod
    async def get_metrics(
        db: AsyncSession,
        level:str,
            extra_dimensions: list[str] ,
            extra_metrics: list[str] ,
            filters

    ) -> List[RevenueMetricResponse]:

        return await SubscriptionRevenueRepository.get_metrics(
            db=db,
            level=level,
            extra_dimensions=extra_dimensions,
            extra_metrics=extra_metrics,
            filters=filters,
        )
