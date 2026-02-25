from fastapi import APIRouter, Body, Depends, Path,Query,HTTPException
import logging
from sqlalchemy.ext.asyncio import AsyncSession
from uuid import UUID

from .deps import CurrentUser, get_db
from ....services.dim_product import DimProductService
from ....services.bridge_tbl import FactCustomerProductBUService

from ....schemas.dim_product import DimProductBase, DimProductCreate,ProductResponse,ProductItemSchema
from ....schemas.dim_bu import ResponseModel
from typing import List

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/dim", tags=["Products"])


@router.get("/product", response_model=ResponseModel, response_model_exclude_none=True)
async def get_products_paginated(
    current_user: CurrentUser,
    offset: int = Query(0, ge=0, description="Number of items to skip"),
    limit: int = Query(50, ge=1, le=500, description="Maximum number of items to return"),
    db: AsyncSession = Depends(get_db)
):
    """
    Retrieve a paginated list of products.

    This endpoint returns product records with pagination support
    using offset and limit parameters.

    Parameters
    ----------
    offset : int (optional, default=0)
        Number of records to skip before returning results.
        Must be greater than or equal to 0.

    limit : int (optional, default=50)
        Maximum number of records to return.
        Must be between 1 and 500.

    Returns
    -------
    ResponseModel
        status : int
            200 if successful.
        message : str
            Operation result message.
        data : dict
            Contains:
                - total  : Total number of products
                - items  : List of product records
                - offset : Current offset value
                - limit  : Current limit value

    Error Responses
    ---------------
    500 Internal Server Error
        Returned when an unexpected error occurs.

    Notes
    -----
    - Requires authenticated user.
    - Supports pagination for efficient data retrieval.
    - Fields with null values are excluded from the response.
    """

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
    current_user: CurrentUser,
    db: AsyncSession = Depends(get_db)
):
    """
    Retrieve distinct product details.

    This endpoint returns unique product records derived from
    fact_customer_product_bu data.

    Returns
    -------
    List[ProductResponse]
        A list of distinct product objects.

    Error Responses
    ---------------
    500 Internal Server Error
        Returned when an unexpected error occurs while fetching data.

    Notes
    -----
    - Requires authenticated user.
    - Returns unique product entries only.
    """

    try:
        return await FactCustomerProductBUService.get_distinct_products(db)
    except Exception as e:
        logger.error(f"Failed to fetch  distinct products : {e}")
        return ResponseModel(status=500, message="Failed to fetch products", error=str(e))

@router.get("/product/items", response_model=List[ProductItemSchema])
async def get_product_items(
    current_user: CurrentUser,
    product_name: str = Query(..., description="Name of the product"),
    db: AsyncSession = Depends(get_db)
):
    """
    Get all product_item_name(s) for a given product_key and product_name
    """
    try:
        items = await DimProductService.get_product_items(db, product_name)
        if not items:
            raise HTTPException(status_code=404, detail="No product items found")
        return items
    except Exception as e:
        return ResponseModel(
            status=500,
            message="Failed to fetch product items",
            error=str(e),
        )
@router.get("/product/{product_key}", response_model=ResponseModel, response_model_exclude_none=True)
async def get_product_by_key(
    current_user: CurrentUser,
    product_key: UUID = Path(..., description="The UUID of the product"),
    db: AsyncSession = Depends(get_db)
):
    """
    Retrieve a product by its unique identifier.

    This endpoint fetches detailed information for a specific product
    based on the provided product UUID.

    Parameters
    ----------
    product_key : UUID (required)
        The unique identifier of the product.

    Returns
    -------
    ResponseModel
        status : int
            200 if found, 404 if not found.
        message : str
            Operation result message.
        data : object
            Product details when found.

    Error Responses
    ---------------
    404 Not Found
        Returned when the product does not exist.

    500 Internal Server Error
        Returned when an unexpected error occurs.

    Notes
    -----
    - Requires authenticated user.
    - Returns structured product data using the base response model.
    """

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
    current_user: CurrentUser,
    product: DimProductCreate = Body(...),
    db: AsyncSession = Depends(get_db)
):
    """
    Create a new product.

    This endpoint inserts a new product record into the system
    using the provided product details.

    Request Body
    ------------
    product : DimProductCreate (required)
        Product creation payload containing required attributes.

    Returns
    -------
    ResponseModel
        status : int
            201 if successfully created.
        message : str
            Operation result message.
        data : dict
            Contains:
                - product_key : UUID of the newly created product

    Error Responses
    ---------------
    400 Bad Request
        Returned if product creation fails due to validation
        or business rule constraints.

    500 Internal Server Error
        Returned when an unexpected error occurs during creation.

    Notes
    -----
    - Requires authenticated user.
    - Only validated fields defined in the creation schema are accepted.
    - Returns the generated product UUID upon success.
    """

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
    current_user: CurrentUser,
    product_key: UUID = Path(..., description="The UUID of the product to delete"),
    db: AsyncSession = Depends(get_db)
):
    """
    Delete a product by its unique identifier.

    This endpoint removes a product record from the system.
    Deletion may fail if the product is referenced by other records.

    Parameters
    ----------
    product_key : UUID (required)
        The unique identifier of the product to delete.

    Returns
    -------
    ResponseModel
        status : int
            200 if successfully deleted.
            400 if deletion is not allowed.
        message : str
            Operation result message.

    Error Responses
    ---------------
    400 Bad Request
        Returned when the product cannot be deleted
        (e.g., referenced by other records).

    500 Internal Server Error
        Returned when an unexpected error occurs.

    Notes
    -----
    - Requires authenticated user.
    - Deletion may be restricted due to foreign key or business constraints.
    """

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
    current_user: CurrentUser,
    bu_id: str = Path(..., description="Business Unit ID"),
    db: AsyncSession = Depends(get_db),
):
    """
    Retrieve products associated with a specific Business Unit (BU).

    This endpoint returns all products mapped to the provided
    Business Unit ID.

    Parameters
    ----------
    bu_id : str (required)
        The identifier of the Business Unit.

    Returns
    -------
    ResponseModel
        status : int
            200 if successful.
        message : str
            Operation result message.
        data : list
            List of products associated with the specified BU.

    Error Responses
    ---------------
    500 Internal Server Error
        Returned when an unexpected error occurs.

    Notes
    -----
    - Requires authenticated user.
    - Returns products linked to the specified Business Unit.
    - Fields with null values are excluded from the response.
    """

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

 