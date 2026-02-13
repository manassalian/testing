from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Dict
from ..repositories.bridge_tbl import (
    FactCustomerProductBURepository
)


class FactCustomerProductBUService:

    @staticmethod
    async def get_distinct_bus(db: AsyncSession) -> List[Dict]:
        return await FactCustomerProductBURepository.get_distinct_bus(db)

    @staticmethod
    async def get_distinct_products(db: AsyncSession) -> List[Dict]:
        return await FactCustomerProductBURepository.get_distinct_products(db)
