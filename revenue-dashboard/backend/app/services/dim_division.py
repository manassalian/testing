import logging
from re import error
from typing import List, Optional
from sqlalchemy.ext.asyncio import AsyncSession

from ..repositories.dim_division import DimDivisionRepository
from ..schemas.dim_division import DimDivisionBase, DimDivisionCreate

logger = logging.getLogger(__name__)


class DimDivisionService:
    """
    Service layer for DimDivision operations using staticmethods.
    """

    @staticmethod
    async def get_active_divisions(
        db: AsyncSession
    ) -> List[DimDivisionBase]:
        """
        Business logic layer for fetching active divisions
        """
        try:
            divisions = await DimDivisionRepository.get_active_divisions(db)

            return divisions
        except Exception as e:
            raise error



    @staticmethod
    async def get_all_divisions(db: AsyncSession) -> List[DimDivisionBase]:
        try:
            logger.info("Fetching all Divisions")
            return await DimDivisionRepository.get_all_divisions(db)
        except Exception as e:
            logger.error("Error in get_all_divisions: %s", e)
            raise e

    @staticmethod
    async def get_division_by_id(
        db: AsyncSession, div_id: str
    ) -> Optional[DimDivisionBase]:
        try:
            logger.info("Fetching Division with ID: %s", div_id)
            return await DimDivisionRepository.get_division_by_id(db, div_id)
        except Exception as e:
            logger.error("Error in get_division_by_id: %s", e)
            raise e

    @staticmethod
    async def create_division(
        db: AsyncSession, division: DimDivisionCreate
    ) -> Optional[DimDivisionBase]:
        try:
            logger.info("Creating Division with ID: %s", division.div_id)
            return await DimDivisionRepository.create_division(db, division)
        except Exception as e:
            logger.error("Error in create_division: %s", e)
            raise e

    @staticmethod
    async def delete_division(db: AsyncSession, div_id: str) -> bool:
        try:
            logger.info("Deleting Division with ID: %s", div_id)
            return await DimDivisionRepository.delete_division(db, div_id)
        except Exception as e:
            logger.error("Error in delete_division: %s", e)
            raise e
