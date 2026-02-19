import logging
from typing import List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from ..repositories.dim_bu import DimBURepository
from ..schemas.dim_bu import DimBUBase, DimBUCreate

logger = logging.getLogger(__name__)


class DimBUService:
    """
    Service layer for DimBU operations using staticmethods.
    """

    @staticmethod
    async def get_all_bus(db: AsyncSession) -> List[DimBUBase]:
        try:
            logger.info("Fetching all Business Units")
            return await DimBURepository.get_all_bus(db)
        except Exception as e:
            logger.error("Error in get_all_bus: %s", e)
            raise e

    @staticmethod
    async def get_bu_by_id(db: AsyncSession, bu_id: str) -> Optional[DimBUBase]:
        try:
            logger.info("Fetching BU with ID: %s", bu_id)
            return await DimBURepository.get_bu_by_id(db, bu_id)
        except Exception as e:
            logger.error("Error in get_bu_by_id: %s", e)
            raise e

    @staticmethod
    async def create_bu(db: AsyncSession, bu: DimBUCreate) -> Optional[DimBUBase]:
        try:
            logger.info("Creating BU with ID: %s", bu.bu_id)
            return await DimBURepository.create_bu(db, bu)
        except Exception as e:
            logger.error("Error in create_bu: %s", e)
            raise e



    @staticmethod
    async def delete_bu(db: AsyncSession, bu_id: str) -> bool:
        try:
            logger.info("Deleting BU with ID: %s", bu_id)
            return await DimBURepository.delete_bu(db, bu_id)
        except Exception as e:
            logger.error("Error in delete_bu: %s", e)
            raise e

    @staticmethod
    async def get_bu_by_div(db: AsyncSession, div_id: str) -> Optional[List[DimBUBase]]:
        try:
            logger.info("Fetching BU with ID: %s", div_id)
            return await DimBURepository.get_bu_by_div(db, div_id)
        except Exception as e:
            logger.error("Error in get_bu_by_div: %s", e)
            raise e


 