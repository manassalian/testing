import logging
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Optional, Dict, Any, List
from ..repositories.support_case import CaseMetricRepository
from ..schemas.support_case import CaseMetricResponse


logger = logging.getLogger(__name__)


class CaseMetricService:

    @staticmethod
    async def get_metric_report(
        db: AsyncSession,
        level: str,
        metric_name: Optional[str],
        extra_dimensions: Optional[List[str]] = None,
        filters: Optional[Dict[str, Any]] = None,
    ) -> List[CaseMetricResponse]:

        try:
            return await CaseMetricRepository.get_metric_report(
                db=db,
                level=level,
                metric_name=metric_name,
                extra_dimensions=extra_dimensions,
                filters=filters,
            )

        except ValueError as ve:
            logger.warning(f"Invalid request parameters: {ve}")
            raise

        except RuntimeError:
            raise

        except Exception as e:
            logger.exception("Unexpected error in CaseMetricService")
            raise RuntimeError("Service layer error while fetching case metrics") from e
