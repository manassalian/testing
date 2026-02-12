import logging
from typing import List, Optional

from sqlalchemy import select, delete
from sqlalchemy.ext.asyncio import AsyncSession

from ..models.silver_layer import DimGeography
from ..schemas.dim_geography import DimGeographyBase, DimGeographyCreate


class DimGeographyRepository:

    @classmethod
    async def get_all_geographies(
        cls, db: AsyncSession
    ) -> List[DimGeographyBase]:
        """
        Fetch all geographies
        """
        try:
            result = await db.execute(select(DimGeography))
            return result.scalars().all()
        except Exception as e:
            logging.error(f"Failed to fetch geographies: {e}")
            return []

    @classmethod
    async def get_geography_by_code(
        cls, db: AsyncSession, country_code: str
    ) -> Optional[DimGeographyBase]:
        """
        Fetch a single geography by country_code
        """
        try:
            result = await db.execute(
                select(DimGeography)
                .where(DimGeography.country_code == country_code)
            )
            return result.scalars().first()
        except Exception as e:
            logging.error(
                f"Failed to fetch geography {country_code}: {e}"
            )
            return None

    @classmethod
    async def create_geography(
        cls, db: AsyncSession, geography: DimGeographyCreate
    ) -> Optional[DimGeographyBase]:
        """
        Create a new geography
        """
        try:
            new_geo = DimGeography(**geography.model_dump())
            db.add(new_geo)
            await db.commit()
            await db.refresh(new_geo)
            return new_geo
        except Exception as e:
            logging.error(
                f"Failed to create geography {geography.country_code}: {e}"
            )
            await db.rollback()
            return None

    @classmethod
    async def delete_geography(
        cls, db: AsyncSession, country_code: str
    ) -> bool:
        """
        Delete geography by country_code
        """
        try:
            await db.execute(
                delete(DimGeography)
                .where(DimGeography.country_code == country_code)
            )
            await db.commit()
            return True
        except Exception as e:
            logging.error(
                f"Failed to delete geography {country_code}: {e}"
            )
            await db.rollback()
            return False
