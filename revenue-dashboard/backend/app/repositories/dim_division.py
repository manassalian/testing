import logging
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete,func,distinct,exists
from typing import List, Optional
from ..models.silver_layer import DimDivision,DimBU,FactCustomerProductBU
from ..schemas.dim_division import DimDivisionBase, DimDivisionCreate


class DimDivisionRepository:

    @classmethod
    async def get_active_divisions(
            cls, db: AsyncSession
    ) -> List[DimDivisionBase]:
        """
        Fetch distinct divisions that have at least one BU
        present in fact_customer_product_bu
        """

        try:
            query = (
                select(DimDivision)
                .distinct()
                .join(DimBU, DimBU.div_id == DimDivision.div_id)
                .where(
                    exists().where(
                        FactCustomerProductBU.bu_id == DimBU.bu_id
                    )
                )
                .where(DimDivision.division_name.isnot(None))
            )

            result = await db.execute(query)
            return result.scalars().all()

        except Exception as e:
            logging.error(f"Failed to fetch active divisions: {e}")
            return []

    @classmethod
    async def get_all_divisions(cls, db: AsyncSession) -> List[DimDivisionBase]:
        """
        Fetch all divisions
        """
        try:
            query = select(DimDivision)
            result = await db.execute(query)
            return result.scalars().all()
        except Exception as e:
            logging.error(f"Failed to fetch divisions: {e}")
            return []

    @classmethod
    async def get_division_by_id(
        cls, db: AsyncSession, div_id: str
    ) -> Optional[DimDivisionBase]:
        """
        Fetch a single division by ID
        """
        try:
            query = select(DimDivision).where(DimDivision.div_id == div_id)
            result = await db.execute(query)
            return result.scalars().first()
        except Exception as e:
            logging.error(f"Failed to fetch division {div_id}: {e}")
            return None

    @classmethod
    async def create_division(
        cls, db: AsyncSession, division: DimDivisionCreate
    ) -> Optional[DimDivisionBase]:
        """
        Create a new division
        """
        try:
            new_division = DimDivision(**division.model_dump())
            db.add(new_division)
            await db.commit()
            await db.refresh(new_division)
            return new_division
        except Exception as e:
            logging.error(f"Failed to create division {division.div_id}: {e}")
            await db.rollback()
            return None

    @classmethod
    async def delete_division(cls, db: AsyncSession, div_id: str) -> bool:
        try:
            # 1. Check FK usage
            result = await db.execute(
                select(func.count())
                .select_from(DimBU)
                .where(DimBU.div_id == div_id)
            )

            if result.scalar() > 0:
                return False  # referenced → block delete

            # 2. Safe delete
            await db.execute(
                delete(DimDivision).where(DimDivision.div_id == div_id)
            )
            await db.commit()
            return True

        except Exception as e:
            await db.rollback()
            logging.error(f"Delete division failed: {e}")
            return False

