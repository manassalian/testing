from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
import logging
from ..models.silver_layer import DimDate


logger = logging.getLogger(__name__)


class DimDateRepository:

    @classmethod
    async def get_all_dates(cls, db: AsyncSession) -> List[DimDate]:
        """
        Fetch all date records from dim_date table
        """
        try:
            query = select(
                DimDate.date_key,
                DimDate.year,
                DimDate.month,
                DimDate.quarter,
            )

            result = await db.execute(query)
            rows = result.all()

            return rows

        except Exception as e:
            logger.exception("Database error while fetching date records")
            raise e
