from fastapi import APIRouter, Body, Depends, Path
import logging
from sqlalchemy.ext.asyncio import AsyncSession
# TODO: Re-enable authentication after API integration testing
# from .deps import CurrentUser, get_db
from .deps import get_db
from ....services.dim_geography import DimGeographyService
from ....schemas.dim_geography import (
    DimGeographyBase,
    DimGeographyCreate
)
from ....schemas.dim_bu import ResponseModel


logger = logging.getLogger(__name__)

router = APIRouter(prefix="/dim", tags=["geographies"])


@router.get("/geography", response_model=ResponseModel, response_model_exclude_none=True)
async def get_all_geographies(db: AsyncSession = Depends(get_db)):  # TODO: Re-enable - current_user: CurrentUser,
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
    # TODO: Re-enable - current_user: CurrentUser,
    country_code: str = Path(..., description="The country code of the geography"),
    db: AsyncSession = Depends(get_db),
):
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
    # TODO: Re-enable - current_user: CurrentUser,
    geography: DimGeographyCreate = Body(...),
    db: AsyncSession = Depends(get_db),
):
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
    # TODO: Re-enable - current_user: CurrentUser,
    country_code: str = Path(..., description="The country code of the geography to delete"),
    db: AsyncSession = Depends(get_db),
):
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
