from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
import logging
from ..repositories.dim_date import DimDateRepository


logger = logging.getLogger(__name__)


class DimDateService:

    @staticmethod
    async def get_all_dates(db: AsyncSession):
        """
        Business logic for retrieving date records
        """
        try:
            return await DimDateRepository.get_all_dates(db)

        except Exception as e:
            logger.exception("Service error while fetching date records")
            raise RuntimeError("Unable to fetch date records") from e
