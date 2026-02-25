import logging
from typing import List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from ..repositories.dim_geography import DimGeographyRepository
from ..schemas.dim_geography import (
    DimGeographyBase,
    DimGeographyCreate,
    GeographicReportRow,
    GeographicReportRequest
)

logger = logging.getLogger(__name__)


class DimGeographyService:
    """
    Service layer for DimGeography operations.
    """

    @staticmethod
    async def get_all_geographies(
        db: AsyncSession
    ) -> List[DimGeographyBase]:
        try:
            logger.info("Fetching all geographies")
            return await DimGeographyRepository.get_all_geographies(db)
        except Exception as e:
            logger.error("Error in get_all_geographies: %s", e)
            raise e

    @staticmethod
    async def get_geography_by_code(
        db: AsyncSession, country_code: str
    ) -> Optional[DimGeographyBase]:
        try:
            logger.info(
                "Fetching geography with code: %s", country_code
            )
            return await DimGeographyRepository.get_geography_by_code(
                db, country_code
            )
        except Exception as e:
            logger.error("Error in get_geography_by_code: %s", e)
            raise e

    @staticmethod
    async def create_geography(
        db: AsyncSession, geography: DimGeographyCreate
    ) -> Optional[DimGeographyBase]:
        try:
            logger.info(
                "Creating geography with code: %s",
                geography.country_code,
            )
            return await DimGeographyRepository.create_geography(
                db, geography
            )
        except Exception as e:
            logger.error("Error in create_geography: %s", e)
            raise e

    @staticmethod
    async def delete_geography(
        db: AsyncSession, country_code: str
    ) -> bool:
        try:
            logger.info(
                "Deleting geography with code: %s", country_code
            )
            return await DimGeographyRepository.delete_geography(
                db, country_code
            )
        except Exception as e:
            logger.error("Error in delete_geography: %s", e)
            raise e

    @staticmethod
    async def get_geographic_report(
            db: AsyncSession,
            request: GeographicReportRequest,
    ) -> List[GeographicReportRow]:
        """
        Fetch a geographic subscription report.
        Logs the error and re-raises so the router can return a proper HTTP response.
        """
        try:
            return await DimGeographyRepository.get_geographic_data(
                db=db,
                group_by=request.group_by,
                month_from=request.month_from,
                month_to=request.month_to,
                division= request.division,
                bu=request.bu,
                product=request.product,
                product_item=request.product_item
            )
        except Exception as e:

            raise e