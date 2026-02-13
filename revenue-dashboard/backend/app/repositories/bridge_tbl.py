from sqlalchemy import select, distinct
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Dict
import logging
from ..models.silver_layer import FactCustomerProductBU, DimBU,DimProduct


class FactCustomerProductBURepository:

    @classmethod
    async def get_distinct_bus(cls, db: AsyncSession) -> List[Dict]:
        """
        Fetch distinct BU id and BU name from fact_customer_product_bu
        """
        try:
            query = (
                select(
                    FactCustomerProductBU.bu_id,
                    DimBU.bu_name
                )
                .distinct()
                .outerjoin(
                    DimBU,
                    FactCustomerProductBU.bu_id == DimBU.bu_id
                )
            )

            result = await db.execute(query)
            rows = result.all()

            return [
                {
                    "bu_id": row.bu_id,
                    "bu_name": row.bu_name
                }
                for row in rows
            ]

        except Exception as e:
            logging.error(f"Failed to fetch distinct BUs: {e}")
            raise e



    @classmethod
    async def get_distinct_products(cls, db: AsyncSession) -> List[Dict]:
        """
                    Fetch distinct product details from fact_customer_product_bu
        """
        try:
                    query = (
                        select(
                            FactCustomerProductBU.product_key,
                            DimProduct.product_name,
                            DimProduct.sub_product_name,
                            DimProduct.product_item_name,
                        )
                        .distinct()
                        .outerjoin(
                            DimProduct,
                            FactCustomerProductBU.product_key == DimProduct.product_key
                        )
                    )

                    result = await db.execute(query)
                    rows = result.all()

                    return [
                        {
                            "product_key": row.product_key,
                            "product_name": row.product_name,
                            "sub_product_name": row.sub_product_name,
                            "product_item_name": row.product_item_name,
                        }
                        for row in rows
                    ]

        except Exception as e:
                    logging.error(f"Failed to fetch distinct products: {e}")
                    raise e

