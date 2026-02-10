import logging
import uuid
from typing import List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete,func
from ..models.silver_layer import DimCustomer
from ..schemas.dim_customer import DimCustomerBase, DimCustomerCreate

logger = logging.getLogger(__name__)

class DimCustomerRepository:

    @classmethod
    async def get_customers_paginated(cls, db: AsyncSession, offset: int = 0, limit: int = 50):
        try:
            query = select(DimCustomer).offset(offset).limit(limit)
            result = await db.execute(query)
            items = result.scalars().all()

            # Optional: get total count
            count_query = select(func.count(DimCustomer.customer_key))
            total_result = await db.execute(count_query)
            total = total_result.scalar()

            return {"total": total, "items": items}
        except Exception as e:
            logger.error(f"Failed to fetch paginated customers: {e}")
            raise e

    @classmethod
    async def get_all_customers(cls, db: AsyncSession) -> List[DimCustomerBase]:
        try:
            query = select(DimCustomer)
            result = await db.execute(query)
            return result.scalars().all()
        except Exception as e:
            logger.error(f"Failed to fetch customers: {e}")
            return []

    @classmethod
    async def get_customer_by_key(cls, db: AsyncSession, customer_key: uuid.UUID) -> Optional[DimCustomerBase]:
        try:
            query = select(DimCustomer).where(DimCustomer.customer_key == customer_key)
            result = await db.execute(query)
            return result.scalars().first()
        except Exception as e:
            logger.error(f"Failed to fetch customer {customer_key}: {e}")
            return None

    @classmethod
    async def create_customer(cls, db: AsyncSession, customer: DimCustomerCreate) -> Optional[DimCustomerBase]:
        try:
            new_customer = DimCustomer(**customer.model_dump())
            db.add(new_customer)
            await db.commit()
            await db.refresh(new_customer)
            return new_customer
        except Exception as e:
            logger.error(f"Failed to create customer {customer.customer_name}: {e}")
            await db.rollback()
            return None

    @classmethod
    async def delete_customer(cls, db: AsyncSession, customer_key: uuid.UUID) -> bool:
        try:
            query = delete(DimCustomer).where(DimCustomer.customer_key == customer_key)
            await db.execute(query)
            await db.commit()
            return True
        except Exception as e:
            logger.error(f"Failed to delete customer {customer_key}: {e}")
            await db.rollback()
            return False
