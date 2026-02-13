from fastapi import APIRouter, Body, Depends, Path
import logging
from sqlalchemy.ext.asyncio import AsyncSession
# TODO: Re-enable authentication after API integration testing
# from .deps import CurrentUser, get_db
from .deps import get_db
from ....services.dim_division import DimDivisionService
from ....schemas.dim_division import (
    DimDivisionBase,
    DimDivisionCreate,

)
from ....schemas.dim_bu import ResponseModel

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/dim", tags=["divisions"])


@router.get("/division", response_model=ResponseModel, response_model_exclude_none=True
)
async def get_all_divisions(db: AsyncSession = Depends(get_db)):  # TODO: Re-enable - current_user: CurrentUser,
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
    # TODO: Re-enable - current_user: CurrentUser,
    div_id: str = Path(..., description="The ID of the Division"),
    db: AsyncSession = Depends(get_db),
):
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
    # TODO: Re-enable - current_user: CurrentUser,
    division: DimDivisionCreate = Body(...),
    db: AsyncSession = Depends(get_db),
):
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
    # TODO: Re-enable - current_user: CurrentUser,
    div_id: str = Path(..., description="The ID of the Division to delete"),
    db: AsyncSession = Depends(get_db),
):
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
