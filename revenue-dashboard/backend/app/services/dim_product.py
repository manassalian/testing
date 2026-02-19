import logging
from typing import List, Optional,Dict
from sqlalchemy.ext.asyncio import AsyncSession
import uuid
from ..repositories.dim_product import DimProductRepository
from ..schemas.dim_product import DimProductBase, DimProductCreate,ProductItemSchema

logger = logging.getLogger(__name__)

class DimProductService:
    """
    Service layer for DimProduct operations
    """

    @staticmethod
    async def get_all_products(db: AsyncSession) -> List[DimProductBase]:
        try:
            logger.info("Fetching all products")
            return await DimProductRepository.get_all_products(db)
        except Exception as e:
            logger.error("Error in get_all_products: %s", e)
            raise e

    @staticmethod
    async def get_products_paginated(db: AsyncSession, offset: int = 0, limit: int = 50):
        return await DimProductRepository.get_products_paginated(db, offset, limit)

    @staticmethod
    async def get_product_by_key(db: AsyncSession, product_key: str) -> Optional[DimProductBase]:
        try:
            logger.info("Fetching product with key: %s", product_key)
            return await DimProductRepository.get_product_by_key(db, product_key)
        except Exception as e:
            logger.error("Error in get_product_by_key: %s", e)
            raise e

    @staticmethod
    async def create_product(db: AsyncSession, product: DimProductCreate) -> Optional[DimProductBase]:
        try:
            logger.info("Creating product: %s", product.product_name)
            return await DimProductRepository.create_product(db, product)
        except Exception as e:
            logger.error("Error in create_product: %s", e)
            raise e

    @staticmethod
    async def delete_product(db: AsyncSession, product_key: str) -> bool:
        try:
            logger.info("Deleting product with key: %s", product_key)
            return await DimProductRepository.delete_product(db, product_key)
        except Exception as e:
            logger.error("Error in delete_product: %s", e)
            raise e

    @staticmethod
    async def get_products_by_bu(
            db: AsyncSession,
            bu_id: str
    ) -> List[DimProductBase]:
        """
        Get product, subproduct, and product item filtered by BU
        """
        try:
            logger.info("Fetching products for BU: %s", bu_id)
            return await DimProductRepository.get_products_by_bu(db, bu_id)
        except Exception as e:
            logger.error("Error in get_products_by_bu: %s", e)
            raise e

    @staticmethod
    async def get_product_items(
            db: AsyncSession, product_name: str
    ) -> List[ProductItemSchema]:
        """
        Get all product_item_name(s) for a given product_key and product_name
        """
        try:
            products = await DimProductRepository.get_products_by_key_and_name(
            db,  product_name  # ← convert str to UUID here
        )

            return [
                ProductItemSchema(
                    product_name=p.product_name,
                    product_item_name=p.product_item_name
                )
                for p in products
            ]
        except Exception as e:
            raise e