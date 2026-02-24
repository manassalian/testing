from fastapi import APIRouter, Body, Depends, Path
import logging
from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from .deps import CurrentUser, get_db
from ....services.dim_division import DimDivisionService
from ....schemas.dim_division import (
    DimDivisionBase,
    DimDivisionCreate,

)
from ....schemas.dim_bu import ResponseModel

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/dim", tags=["Divisions"])


@router.get(
    "/active",
    response_model=List[DimDivisionBase],
    summary="Get active divisions"
)
async def get_active_divisions(
    current_user: CurrentUser,db: AsyncSession = Depends(get_db)
):
    """
    Returns distinct divisions that:
    - Have BUs present in fact_customer_product_bu
    - Have non-null division_name
    """
    return await DimDivisionService.get_active_divisions(db)


@router.get("/division", response_model=ResponseModel, response_model_exclude_none=True
)
async def get_all_divisions(current_user: CurrentUser,db: AsyncSession = Depends(get_db)):
    """
    Retrieve all divisions.

    This endpoint returns a complete list of divisions available in the system.

    Returns
    -------
    ResponseModel
        status : int
            200 if the request is successful.
        message : str
            Operation result message.
        data : list
            List of division records.

    Error Responses
    ---------------
    500 Internal Server Error
        Returned when an unexpected error occurs while fetching divisions.

    Notes
    -----
    - Requires authenticated user.
    - Returns all division records without pagination.
    - Fields with null values are excluded from the response.
    """

    try:
        data = await DimDivisionService.get_all_divisions(db)
        data = [DimDivisionBase.model_validate(d) for d in data]
        return ResponseModel(status=200, message="Success", data=data).model_dump(exclude_none=True)
    except Exception as e:
        logger.error(f"Failed to fetch all divisions: {e}")
        return ResponseModel(
            status=500,
            message="Failed to fetch divisions",
            error=str(e),
        ).model_dump(exclude_none=True)


@router.get("/division/{div_id}", response_model=ResponseModel,    response_model_exclude_none=True
)
async def get_division_by_id(
    current_user: CurrentUser,
    div_id: str = Path(..., description="The ID of the Division"),
    db: AsyncSession = Depends(get_db),
):
    """
    Retrieve a division by its unique identifier.

    This endpoint fetches detailed information for a specific division
    based on the provided division ID.

    Parameters
    ----------
    div_id : str (required)
        The unique identifier of the division.

    Returns
    -------
    ResponseModel
        status : int
            200 if found, 404 if not found.
        message : str
            Operation result message.
        data : object
            Division details when found.

    Error Responses
    ---------------
    404 Not Found
        Returned when the division does not exist.

    500 Internal Server Error
        Returned when an unexpected error occurs.

    Notes
    -----
    - Requires authenticated user.
    - Returns structured division data using the base response model.
    """

    try:
        division = await DimDivisionService.get_division_by_id(db, div_id)
        if not division:
            return ResponseModel(
                status=404,
                message="Division not found",
                data=None,
            ).model_dump(exclude_none=True)

        division_model = DimDivisionBase.model_validate(division)
        return ResponseModel(status=200, message="Success", data=division_model).model_dump(exclude_none=True)

    except Exception as e:
        logger.error(f"Failed to fetch Division {div_id}: {e}")
        return ResponseModel(
            status=500,
            message="Failed to fetch Division",
            data=None,
            error=str(e),
        ).model_dump(exclude_none=True)


@router.post("/division", response_model=ResponseModel, response_model_exclude_none=True)
async def create_division(
    current_user: CurrentUser,
    division: DimDivisionCreate = Body(...),
    db: AsyncSession = Depends(get_db),
):
    """
    Create a new division.

    This endpoint inserts a new division record into the system
    using the provided division details.

    Request Body
    ------------
    division : DimDivisionCreate (required)
        Division creation payload containing required attributes.

    Returns
    -------
    ResponseModel
        status : int
            201 if successfully created.
        message : str
            Operation result message.
        data : dict
            Contains:
                - div_id : Identifier of the newly created division

    Error Responses
    ---------------
    400 Bad Request
        Returned if division creation fails due to validation
        or business rule constraints.

    500 Internal Server Error
        Returned when an unexpected error occurs during creation.

    Notes
    -----
    - Requires authenticated user.
    - Only validated fields defined in the creation schema are accepted.
    - Returns the generated division ID upon successful creation.
    """

    try:
        new_division = await DimDivisionService.create_division(db, division)

        if not new_division:
            return ResponseModel(
                status=400,
                message="Failed to create Division",
            ).model_dump(exclude_none=True)

        new_division = DimDivisionBase.model_validate(new_division)
        return ResponseModel(
            status=201,
            message="Division created successfully",
            data={"div_id":new_division.div_id},
        ).model_dump(exclude_none=True)

    except Exception as e:
        logger.error(f"Failed to create Division {division.div_id}: {e}")
        return ResponseModel(
            status=500,
            message="Failed to create Division",
            error=str(e),
        ).model_dump(exclude_none=True)


@router.delete("/division/{div_id}", response_model=ResponseModel,    response_model_exclude_none=True)
async def delete_division(
    current_user: CurrentUser,
    div_id: str = Path(..., description="The ID of the Division to delete"),
    db: AsyncSession = Depends(get_db),
):
    """
    Delete a division by its unique identifier.

    This endpoint removes a division from the system.
    Deletion may fail if the division is referenced by other records.

    Parameters
    ----------
    div_id : str (required)
        The unique identifier of the division to delete.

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
        Returned when the division cannot be deleted
        (e.g., referenced by other records).

    500 Internal Server Error
        Returned when an unexpected error occurs.

    Notes
    -----
    - Requires authenticated user.
    - Deletion may be restricted due to foreign key or business rule constraints.
    - Fields with null values are excluded from the response.
    """

    try:
        success = await DimDivisionService.delete_division(db, div_id)
        if not success:
            return ResponseModel(
                status=400,
                message="Cannot delete Division. It may be referenced elsewhere.",
            )

        return ResponseModel(
            status=200,
            message="Division deleted successfully",
        )

    except Exception as e:
        logger.error(f"Failed to delete Division {div_id}: {e}")
        return ResponseModel(
            status=500,
            message="Failed to delete Division",
            error=str(e),
        )
