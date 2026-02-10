import logging
from typing import Optional, Dict, Any, List
from sqlalchemy.ext.asyncio import AsyncSession
from  ..repositories.support_case import CaseQueryManager
from ..schemas.support_case import MetricData,CaseMetricGroupedResponse

logger = logging.getLogger(__name__)


class CaseService:
    """
    Service layer for CaseData using staticmethods.
    """
    @staticmethod
    async def get_case_statistics(
        db: AsyncSession,
        metric_name:str,
        filters: Optional[Dict[str, Any]] = None
    ) -> CaseMetricGroupedResponse:
        try:
            logger.info("Fetching case statistics for metric: %s", metric_name)
            rows= await CaseQueryManager.get_case_statistics(db=db,metric_name=metric_name, filters=filters)
            data = [
                MetricData(metric_value=r.metric_value, case_count=r.case_count)
                for r in rows
            ]

            return CaseMetricGroupedResponse( metric_type=metric_name,data=data)
        except Exception as e:
            raise e
