from fastapi import APIRouter, Body, Depends, Path,Query
import logging
from sqlalchemy.ext.asyncio import AsyncSession
from uuid import UUID

# TODO: Re-enable authentication after API integration testing
# from .deps import CurrentUser, get_db
from .deps import get_db
from ....services.dim_customer import DimCustomerService
from ....schemas.dim_customer import DimCustomerBase, DimCustomerCreate
from ....schemas.dim_bu import ResponseModel  # generic ResponseModel

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/dim", tags=["customers"])


@router.get("/customer", response_model=ResponseModel, response_model_exclude_none=True)
async def get_customers_paginated(
    # TODO: Re-enable - current_user: CurrentUser,
    offset: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=500),
    db: AsyncSession = Depends(get_db)
):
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
    # TODO: Re-enable - current_user: CurrentUser,
    customer_key: UUID = Path(..., description="The UUID of the customer"),
    db: AsyncSession = Depends(get_db)
):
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
    # TODO: Re-enable - current_user: CurrentUser,
    customer: DimCustomerCreate = Body(...),
    db: AsyncSession = Depends(get_db)
):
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
    # TODO: Re-enable - current_user: CurrentUser,
    customer_key: UUID = Path(..., description="The UUID of the customer to delete"),
    db: AsyncSession = Depends(get_db)
):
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
