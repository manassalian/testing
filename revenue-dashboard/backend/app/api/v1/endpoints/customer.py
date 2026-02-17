from fastapi import APIRouter, Body, Depends, Path,Query
import logging
from sqlalchemy.ext.asyncio import AsyncSession
from uuid import UUID

from .deps import CurrentUser, get_db
from ....services.dim_customer import DimCustomerService
from ....schemas.dim_customer import DimCustomerBase, DimCustomerCreate
from ....schemas.dim_bu import ResponseModel  # generic ResponseModel

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/dim", tags=["Customers"])


@router.get("/customer", response_model=ResponseModel, response_model_exclude_none=True)
async def get_customers_paginated(
    current_user: CurrentUser,
    offset: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=500),
    db: AsyncSession = Depends(get_db)
):
    """
    Retrieve a paginated list of customers.

    This endpoint returns customers with pagination support using offset and limit.
    Results include the total number of customers and the current page metadata.

    Parameters
    ----------
    offset : int (optional, default=0)
        Number of records to skip before starting to return results.
        Must be greater than or equal to 0.

    limit : int (optional, default=50)
        Maximum number of records to return.
        Must be between 1 and 500.

    Returns
    -------
    ResponseModel
        status : int
            HTTP-like status code.
        message : str
            Operation result message.
        data : dict
            Contains:
                - total  : Total number of customers
                - items  : List of customer records
                - offset : Current offset value
                - limit  : Current limit value

    Error Responses
    ---------------
    500 Internal Server Error
        Returned when an unexpected error occurs while fetching customers.

    Notes
    -----
    - Requires authenticated user.
    - Pagination parameters control result size.
    - Fields with null values are excluded from the response.
    """

    try:
        result = await DimCustomerService.get_customers_paginated(db, offset, limit)
        # Convert items to Pydantic v2
        items = [DimCustomerBase.model_validate(c) for c in result["items"]]
        return ResponseModel(
            status=200,
            message="Success",
            data={"total": result["total"], "items": items, "offset": offset, "limit": limit}
        )
    except Exception as e:
        logger.error(f"Failed to fetch paginated customers: {e}")
        return ResponseModel(status=500, message="Failed to fetch customers", error=str(e))

@router.get("/customer/{customer_key}", response_model=ResponseModel, response_model_exclude_none=True)
async def get_customer_by_key(
    current_user: CurrentUser,
    customer_key: UUID = Path(..., description="The UUID of the customer"),
    db: AsyncSession = Depends(get_db)
):
    """
    Retrieve a single customer by its unique identifier.

    This endpoint fetches detailed information for a specific customer
    based on the provided UUID.

    Parameters
    ----------
    customer_key : UUID (required)
        The unique identifier of the customer.

    Returns
    -------
    ResponseModel
        status : int
            200 if found, 404 if not found.
        message : str
            Operation result message.
        data : object
            Customer details when found.

    Error Responses
    ---------------
    404 Not Found
        Returned when the customer does not exist.

    500 Internal Server Error
        Returned when an unexpected error occurs.

    Notes
    -----
    - Requires authenticated user.
    - Returns structured customer data using the base response model.
    """

    try:
        customer = await DimCustomerService.get_customer_by_key(db, customer_key)
        if not customer:
            return ResponseModel(status=404, message="Customer not found", data=None)

        customer_model = DimCustomerBase.model_validate(customer)
        return ResponseModel(status=200, message="Success", data=customer_model)
    except Exception as e:
        logger.error(f"Failed to fetch customer {customer_key}: {e}")
        return ResponseModel(status=500, message="Failed to fetch customer", error=str(e))


@router.post("/customer", response_model=ResponseModel, response_model_exclude_none=True)
async def create_customer(
    current_user: CurrentUser,
    customer: DimCustomerCreate = Body(...),
    db: AsyncSession = Depends(get_db)
):
    """
    Create a new customer record.

    This endpoint inserts a new customer into the system using
    the provided customer details.

    Request Body
    ------------
    customer : DimCustomerCreate (required)
        Customer creation payload containing required customer attributes.

    Returns
    -------
    ResponseModel
        status : int
            201 if successfully created.
        message : str
            Operation result message.
        data : dict
            Contains:
                - customer_id : UUID of the newly created customer

    Error Responses
    ---------------
    400 Bad Request
        Returned if customer creation fails due to validation or business constraints.

    500 Internal Server Error
        Returned when an unexpected error occurs during creation.

    Notes
    -----
    - Requires authenticated user.
    - Only validated fields defined in the creation schema are accepted.
    - Returns the generated customer UUID upon success.
    """

    try:
        new_customer = await DimCustomerService.create_customer(db, customer)
        if not new_customer:
            return ResponseModel(status=400, message="Failed to create customer")

        new_customer_model = DimCustomerBase.model_validate(new_customer)
        return ResponseModel(status=201, message="Customer created successfully", data={"customer_id":new_customer_model.customer_key})
    except Exception as e:
        logger.error(f"Failed to create customer {customer.customer_name}: {e}")
        return ResponseModel(status=500, message="Failed to create customer", error=str(e))


@router.delete("/customer/{customer_key}", response_model=ResponseModel, response_model_exclude_none=True)
async def delete_customer(
    current_user: CurrentUser,
    customer_key: UUID = Path(..., description="The UUID of the customer to delete"),
    db: AsyncSession = Depends(get_db)
):
    """
    Delete a customer by its unique identifier.

    This endpoint removes a customer record from the system.
    Deletion may fail if the customer is referenced by other records.

    Parameters
    ----------
    customer_key : UUID (required)
        The unique identifier of the customer to delete.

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
        Returned when the customer cannot be deleted
        (e.g., referenced by other records).

    500 Internal Server Error
        Returned when an unexpected error occurs.

    Notes
    -----
    - Requires authenticated user.
    - Deletion may be restricted due to foreign key or business rule constraints.
    """

    try:
        success = await DimCustomerService.delete_customer(db, customer_key)
        if not success:
            return ResponseModel(
                status=400,
                message="Cannot delete customer. It may be referenced elsewhere.",
            )
        return ResponseModel(status=200, message="Customer deleted successfully")
    except Exception as e:
        logger.error(f"Failed to delete customer {customer_key}: {e}")
        return ResponseModel(status=500, message="Failed to delete customer", error=str(e))
