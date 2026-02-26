from fastapi import APIRouter, Body, Depends, Path,HTTPException
import logging
from sqlalchemy.ext.asyncio import AsyncSession
from .deps import CurrentUser, get_db
from typing import List
from ....services.dim_geography import DimGeographyService
from ....schemas.dim_geography import (
    DimGeographyBase,
    DimGeographyCreate,
    GeographicReportRequest,
    GeographicReportRow
)
from ....schemas.dim_bu import ResponseModel


logger = logging.getLogger(__name__)

router = APIRouter(prefix="/dim", tags=["Geographies"])


@router.get("/geography", response_model=ResponseModel, response_model_exclude_none=True)
async def get_all_geographies( current_user: CurrentUser,db: AsyncSession = Depends(get_db)):
    """
    Retrieve all geographies.

    This endpoint returns a complete list of geography records
    available in the system.

    Returns
    -------
    ResponseModel
        status : int
            200 if the request is successful.
        message : str
            Operation result message.
        data : list
            List of geography records.

    Error Responses
    ---------------
    500 Internal Server Error
        Returned when an unexpected error occurs while fetching geographies.

    Notes
    -----
    - Requires authenticated user.
    - Returns all geography records without pagination.
    - Fields with null values are excluded from the response.
    """

    try:
        data = await DimGeographyService.get_all_geographies(db)
        data = [DimGeographyBase.model_validate(d) for d in data]
        return ResponseModel(status=200, message="Success", data=data)
    except Exception as e:
        logger.error(f"Failed to fetch all geographies: {e}")
        return ResponseModel(
            status=500,
            message="Failed to fetch geographies",
            error=str(e),
        )


@router.get("/geography/{country_code}", response_model=ResponseModel, response_model_exclude_none=True)
async def get_geography_by_code(
    current_user: CurrentUser,
    country_code: str = Path(..., description="The country code of the geography"),
    db: AsyncSession = Depends(get_db),
):
    """
    Retrieve a geography by its country code.

    This endpoint fetches detailed information for a specific geography
    based on the provided country code.

    Parameters
    ----------
    country_code : str (required)
        The unique country code of the geography (e.g., ISO country code).

    Returns
    -------
    ResponseModel
        status : int
            200 if found, 404 if not found.
        message : str
            Operation result message.
        data : object
            Geography details when found.

    Error Responses
    ---------------
    404 Not Found
        Returned when the geography does not exist.

    500 Internal Server Error
        Returned when an unexpected error occurs.

    Notes
    -----
    - Requires authenticated user.
    - Returns structured geography data using the base response model.
    """

    try:
        geo = await DimGeographyService.get_geography_by_code(db, country_code)
        if not geo:
            return ResponseModel(
                status=404,
                message="Geography not found",
                data=None,
            )

        geo_model = DimGeographyBase.model_validate(geo)
        return ResponseModel(status=200, message="Success", data=geo_model)

    except Exception as e:
        logger.error(f"Failed to fetch geography {country_code}: {e}")
        return ResponseModel(
            status=500,
            message="Failed to fetch geography",
            data=None,
            error=str(e),
        )


@router.post("/geography", response_model=ResponseModel, response_model_exclude_none=True)
async def create_geography(
    current_user: CurrentUser,
    geography: DimGeographyCreate = Body(...),
    db: AsyncSession = Depends(get_db),
):
    """
    Create a new geography.

    This endpoint inserts a new geography record into the system
    using the provided geography details.

    Request Body
    ------------
    geography : DimGeographyCreate (required)
        Geography creation payload containing required attributes
        such as country code and related metadata.

    Returns
    -------
    ResponseModel
        status : int
            201 if successfully created.
        message : str
            Operation result message.
        data : object
            The newly created geography record.

    Error Responses
    ---------------
    400 Bad Request
        Returned if geography creation fails due to validation
        or business rule constraints.

    500 Internal Server Error
        Returned when an unexpected error occurs during creation.

    Notes
    -----
    - Requires authenticated user.
    - Only validated fields defined in the creation schema are accepted.
    - Returns the created geography details upon success.
    """
    try:
        new_geo = await DimGeographyService.create_geography(db, geography)
        if not new_geo:
            return ResponseModel(
                status=400,
                message="Failed to create geography",
            )

        new_geo_model = DimGeographyBase.model_validate(new_geo)
        return ResponseModel(
            status=201,
            message="Geography created successfully",
            data=new_geo_model,
        )

    except Exception as e:
        logger.error(f"Failed to create geography {geography.country_code}: {e}")
        return ResponseModel(
            status=500,
            message="Failed to create geography",
            error=str(e),
        )


@router.delete("/geography/{country_code}", response_model=ResponseModel, response_model_exclude_none=True)
async def delete_geography(
    current_user: CurrentUser,
    country_code: str = Path(..., description="The country code of the geography to delete"),
    db: AsyncSession = Depends(get_db),
):
    """
    Delete a geography by its country code.

    This endpoint removes a geography record from the system.
    Deletion may fail if the geography is referenced by other records.

    Parameters
    ----------
    country_code : str (required)
        The unique country code of the geography to delete.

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
        Returned when the geography cannot be deleted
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
        success = await DimGeographyService.delete_geography(db, country_code)
        if not success:
            return ResponseModel(
                status=400,
                message="Cannot delete Geography. It may be referenced elsewhere.",
            )

        return ResponseModel(
            status=200,
            message="Geography deleted successfully",
        )

    except Exception as e:
        logger.error(f"Failed to delete geography {country_code}: {e}")
        return ResponseModel(
            status=500,
            message="Failed to delete geography",
            error=str(e),
        )

@router.post(
    "/customer/report",
    response_model=List[GeographicReportRow],
    response_model_exclude_none=True,
    summary="Geographic subscription report",
    description=(
        "Returns customer counts grouped by country plus an optional second "
        "dimension. Supported `group_by` values: `country`, `country_bu`, "
        "`country_main_product`, `country_sub_product`, `country_product_item`. "
        "Pass `month_from` and  `month_to` (1-12) to filter by a specific month."
    ),
)
async def get_geographic_report(
    request: GeographicReportRequest,
    db: AsyncSession = Depends(get_db),
):
    try:
        return await DimGeographyService.get_geographic_report(db=db, request=request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

