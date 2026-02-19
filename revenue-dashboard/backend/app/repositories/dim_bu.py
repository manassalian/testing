import logging
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete, func
from typing import List, Optional
from ..models.silver_layer import DimBU,FactCustomerProductBU
from ..schemas.dim_bu import DimBUBase, DimBUCreate

class DimBURepository:

    @classmethod
    async def get_all_bus(cls, db: AsyncSession) -> List[DimBUBase]:
        """
        Fetch all business units
        """
        try:
            query = select(DimBU)
            result = await db.execute(query)
            rows = result.scalars().all()
            return rows
        except Exception as e:
            logging.error(f"Failed to fetch BUs: {e}")
            return []

    @classmethod
    async def get_bu_by_id(cls, db: AsyncSession, bu_id: str) -> Optional[DimBUBase]:
        """
        Fetch a single BU by ID
        """
        try:
            query = select(DimBU).where(DimBU.bu_id == bu_id)
            result = await db.execute(query)
            return result.scalars().first()
        except Exception as e:
            logging.error(f"Failed to fetch BU {bu_id}: {e}")
            return None

    @classmethod
    async def create_bu(cls, db: AsyncSession, bu: DimBUCreate) -> Optional[DimBUBase]:
        """
        Create a new BU
        """
        try:
            new_bu = DimBU(**bu.model_dump())
            db.add(new_bu)
            await db.commit()
            await db.refresh(new_bu)
            return new_bu
        except Exception as e:
            logging.error(f"Failed to create BU {bu.bu_id}: {e}")
            await db.rollback()
            return None


    @classmethod
    async def delete_bu(cls, db: AsyncSession, bu_id: str) -> bool:
        """
        Delete a BU by ID
        """
        try:
            query = delete(DimBU).where(DimBU.bu_id == bu_id)
            await db.execute(query)
            await db.commit()
            return True
        except Exception as e:
            logging.error(f"Failed to delete BU {bu_id}: {e}")
            await db.rollback()
            return False

    @classmethod
    async def get_bu_by_div(cls, db: AsyncSession, div_id: str) -> Optional[List[DimBUBase]]:
        """
        Fetch BUs by Division ID, but only include BUs that exist in FactCustomerProductBU.
        """
        try:
            # Subquery to get all BU IDs present in FactCustomerProductBU
            subquery = select(FactCustomerProductBU.bu_id).distinct()

            # Main query: select BUs by division and filter with the subquery
            query = (
                select(DimBU)
                .where(DimBU.div_id == div_id)
                .where(DimBU.bu_id.in_(subquery))
            )

            result = await db.execute(query)
            return result.scalars().all()

        except Exception as e:
            logging.error(f"Failed to fetch BU by division {div_id}: {e}")
            return None


 