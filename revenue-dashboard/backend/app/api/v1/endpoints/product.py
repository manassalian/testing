from fastapi import APIRouter, Body, Depends, Path,Query
import logging
from sqlalchemy.ext.asyncio import AsyncSession
from uuid import UUID

# TODO: Re-enable authentication after API integration testing
# from .deps import CurrentUser, get_db
from .deps import get_db
from ....services.dim_product import DimProductService
from ....services.bridge_tbl import FactCustomerProductBUService

from ....schemas.dim_product import DimProductBase, DimProductCreate,ProductResponse
from ....schemas.dim_bu import ResponseModel
from typing import List

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/dim", tags=["products"])


@router.get("/product", response_model=ResponseModel, response_model_exclude_none=True)
async def get_products_paginated(
    # TODO: Re-enable - current_user: CurrentUser,
    offset: int = Query(0, ge=0, description="Number of items to skip"),
    limit: int = Query(50, ge=1, le=500, description="Maximum number of items to return"),
    db: AsyncSession = Depends(get_db)
):
    try:
        result = await DimProductService.get_products_paginated(db, offset, limit)
        items = [DimProductBase.model_validate(p) for p in result["items"]]
        return ResponseModel(
            status=200,
            message="Success",
            data={
                "total": result["total"],
                "items": items,
                "offset": offset,
                "limit": limit
            }
        )
    except Exception as e:
        logger.error(f"Failed to fetch paginated products: {e}")
        return ResponseModel(status=500, message="Failed to fetch products", error=str(e))

@router.get("/products", response_model=List[ProductResponse])
async def get_distinct_products(
    # TODO: Re-enable - current_user: CurrentUser,
    db: AsyncSession = Depends(get_db)
):
    """
    Get distinct product details from fact_customer_product_bu
    """
    try:
        return await FactCustomerProductBUService.get_distinct_products(db)
    except Exception as e:
        logger.error(f"Failed to fetch  distinct products : {e}")
        return ResponseModel(status=500, message="Failed to fetch products", error=str(e))


@router.get("/product/{product_key}", response_model=ResponseModel, response_model_exclude_none=True)
async def get_product_by_key(
    # TODO: Re-enable - current_user: CurrentUser,
    product_key: UUID = Path(..., description="The UUID of the product"),
    db: AsyncSession = Depends(get_db)
):
    try:
        product = await DimProductService.get_product_by_key(db, product_key)
        if not product:
            return ResponseModel(status=404, message="Product not found", data=None)

        product_model = DimProductBase.model_validate(product)
        return ResponseModel(status=200, message="Success", data=product_model)
    except Exception as e:
        logger.error(f"Failed to fetch product {product_key}: {e}")
        return ResponseModel(status=500, message="Failed to fetch product", error=str(e))


@router.post("/product", response_model=ResponseModel, response_model_exclude_none=True)
async def create_product(
    # TODO: Re-enable - current_user: CurrentUser,
    product: DimProductCreate = Body(...),
    db: AsyncSession = Depends(get_db)
):
    try:
        new_product = await DimProductService.create_product(db, product)
        if not new_product:
            return ResponseModel(status=400, message="Failed to create product")

        new_product_model = DimProductBase.model_validate(new_product)
        return ResponseModel(status=201, message="Product created successfully", data={"product_key":new_product_model.product_key})
    except Exception as e:
        logger.error(f"Failed to create product {product.product_name}: {e}")
        return ResponseModel(status=500, message="Failed to create product", error=str(e))


@router.delete("/product/{product_key}", response_model=ResponseModel, response_model_exclude_none=True)
async def delete_product(
    # TODO: Re-enable - current_user: CurrentUser,
    product_key: UUID = Path(..., description="The UUID of the product to delete"),
    db: AsyncSession = Depends(get_db)
):
    try:
        success = await DimProductService.delete_product(db, product_key)
        if not success:
            return ResponseModel(
                status=400,
                message="Cannot delete product. It may be referenced elsewhere.",
            )
        return ResponseModel(status=200, message="Product deleted successfully")
    except Exception as e:
        logger.error(f"Failed to delete product {product_key}: {e}")
        return ResponseModel(status=500, message="Failed to delete product", error=str(e))

@router.get(
    "/product/bu/{bu_id}",
    response_model=ResponseModel,
    response_model_exclude_none=True
)
async def get_products_by_bu(
    # TODO: Re-enable - current_user: CurrentUser,
    bu_id: str = Path(..., description="Business Unit ID"),
    db: AsyncSession = Depends(get_db),
):
    try:
        products = await DimProductService.get_products_by_bu(db, bu_id)
        products = [DimProductBase.model_validate(p) for p in products]

        return ResponseModel(
            status=200,
            message="Success",
            data=products
        )

    except Exception as e:
        logger.error(f"Failed to fetch products for BU {bu_id}: {e}")
        return ResponseModel(
            status=500,
            message="Failed to fetch products",
            error=str(e),
        )
