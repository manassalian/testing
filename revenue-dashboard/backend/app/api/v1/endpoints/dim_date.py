from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
import logging
from .deps import CurrentUser, get_db
from ....services.dim_date import DimDateService
from ....schemas.dim_date import DateResponse


router = APIRouter(prefix="/dim", tags=["date-range"])
logger = logging.getLogger(__name__)


@router.get("/dates", response_model=List[DateResponse])
async def get_dates(current_user: CurrentUser,db: AsyncSession = Depends(get_db)):
    """
    Get all date records from dim_date table
    """
    try:
        data = await DimDateService.get_all_dates(db)
        return data

    except RuntimeError as re:
        logger.error(f"Runtime error: {re}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to retrieve date records"
        )

    except Exception as e:
        logger.exception("Unexpected error in get_dates endpoint")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal server error"
        )
