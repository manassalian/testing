import logging
import uuid
from typing import List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete,func,distinct,and_
from ..models.silver_layer import DimProduct,FactCustomerProductBU
from ..schemas.dim_product import DimProductBase, DimProductCreate

logger = logging.getLogger(__name__)

class DimProductRepository:

    @classmethod
    async def get_products_paginated(cls, db: AsyncSession, offset: int = 0, limit: int = 50):
        """
        Fetch products with pagination
        """
        try:
            query = select(DimProduct).offset(offset).limit(limit)
            result = await db.execute(query)
            items = result.scalars().all()

            # Total count for metadata
            count_query = select(func.count(DimProduct.product_key))
            total_result = await db.execute(count_query)
            total = total_result.scalar()

            return {"total": total, "items": items}
        except Exception as e:
            logger.error(f"Failed to fetch paginated products: {e}")
            raise e

    @classmethod
    async def get_all_products(cls, db: AsyncSession) -> List[DimProductBase]:
        """
        Fetch all products
        """
        try:
            query = select(DimProduct)
            result = await db.execute(query)
            rows = result.scalars().all()
            return rows
        except Exception as e:
            logger.error(f"Failed to fetch products: {e}")
            return []

    @classmethod
    async def get_product_by_key(cls, db: AsyncSession, product_key: uuid.UUID) -> Optional[DimProductBase]:
        """
        Fetch a single product by product_key
        """
        try:
            query = select(DimProduct).where(DimProduct.product_key == product_key)
            result = await db.execute(query)
            return result.scalars().first()
        except Exception as e:
            logger.error(f"Failed to fetch product {product_key}: {e}")
            return None

    @classmethod
    async def get_products_by_key_and_name(
            cls, db: AsyncSession, product_name: str
    ) -> List[DimProduct]:
        """
        Fetch all products matching product_key and product_name
        """
        try:
            query = select(DimProduct).where(

                    DimProduct.product_name == product_name

            )
            result = await db.execute(query)
            return result.scalars().all()
        except Exception as e:
            logger.error(f"Failed to fetch products {product_key} with name {product_name}: {e}")
            raise e

    @classmethod
    async def create_product(cls, db: AsyncSession, product: DimProductCreate) -> Optional[DimProductBase]:
        """
        Create a new product
        """
        try:
            new_product = DimProduct(**product.model_dump())
            db.add(new_product)
            await db.commit()
            await db.refresh(new_product)
            return new_product
        except Exception as e:
            logger.error(f"Failed to create product {product.product_name}: {e}")
            await db.rollback()
            return None

    @classmethod
    async def delete_product(cls, db: AsyncSession, product_key: uuid.UUID) -> bool:
        """
        Delete a product by product_key
        """
        try:
            query = delete(DimProduct).where(DimProduct.product_key == product_key)
            await db.execute(query)
            await db.commit()
            return True
        except Exception as e:
            logger.error(f"Failed to delete product {product_key}: {e}")
            await db.rollback()
            return False

    @classmethod
    async def get_products_by_bu(
            cls,
            db: AsyncSession,
            bu_id: str
    ) -> List[DimProduct]:
        """
        Fetch products (product, subproduct, product item) for a given BU
        using LEFT JOIN between fact_customer_product_bu and dim_product
        """
        try:
            query = (
                select(DimProduct)
                .join(
                    FactCustomerProductBU,
                    FactCustomerProductBU.product_key == DimProduct.product_key,
                    isouter=True,
                )
                .where(FactCustomerProductBU.bu_id == bu_id)
                .distinct(DimProduct.product_key)
            )

            result = await db.execute(query)
            # result contains tuples (product_key, DimProduct)
            products = result.scalars().all()
            return products

        except Exception as e:
            logger.error(f"Failed to fetch products for BU {bu_id}: {e}")
            raise e
 