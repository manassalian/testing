import logging
from typing import List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from ..repositories.dim_customer import DimCustomerRepository
from ..schemas.dim_customer import DimCustomerBase, DimCustomerCreate

logger = logging.getLogger(__name__)

class DimCustomerService:

    @staticmethod
    async def get_all_customers(db: AsyncSession) -> List[DimCustomerBase]:
        try:
            logger.info("Fetching all customers")
            return await DimCustomerRepository.get_all_customers(db)
        except Exception as e:
            logger.error("Error in get_all_customers: %s", e)
            raise e

    @staticmethod
    async def get_customer_by_key(db: AsyncSession, customer_key: str) -> Optional[DimCustomerBase]:
        try:
            logger.info("Fetching customer with key: %s", customer_key)
            return await DimCustomerRepository.get_customer_by_key(db, customer_key)
        except Exception as e:
            logger.error("Error in get_customer_by_key: %s", e)
            raise e

    @staticmethod
    async def create_customer(db: AsyncSession, customer: DimCustomerCreate) -> Optional[DimCustomerBase]:
        try:
            logger.info("Creating customer: %s", customer.customer_name)
            return await DimCustomerRepository.create_customer(db, customer)
        except Exception as e:
            logger.error("Error in create_customer: %s", e)
            raise e

    @staticmethod
    async def delete_customer(db: AsyncSession, customer_key: str) -> bool:
        try:
            logger.info("Deleting customer with key: %s", customer_key)
            return await DimCustomerRepository.delete_customer(db, customer_key)
        except Exception as e:
            logger.error("Error in delete_customer: %s", e)
            raise e

    @staticmethod
    async def get_customers_paginated(db: AsyncSession, offset: int = 0, limit: int = 50):
        return await DimCustomerRepository.get_customers_paginated(db, offset, limit)
