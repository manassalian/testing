from fastapi import APIRouter, Depends, Query, Body,HTTPException,status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Optional, Dict, Any
from ....schemas.churn_analysis import ChurnMetricResponse, ChurnRequest, ChurnFilter
from ....services.churn_analysis import ChurnMetricService
from .deps import CurrentUser, get_db

router = APIRouter(prefix="/analytics", tags=["Churn Analytics"])


@router.post(
    "/churn",
    response_model=List[ChurnMetricResponse],
    response_model_exclude_none=True
)
async def get_churn_metrics(
    current_user: CurrentUser,
    level: str = Query(
        ...,
        description="Aggregation level: overall, business_unit, main_product, sub_product, product_item"
    ),
    body: Optional[ChurnRequest] = Body(None),
    db: AsyncSession = Depends(get_db)
):
    """
    Compute churn metrics dynamically with:
    - level: query param
    - extra_dimensions: additional group-by columns in body
    - filters: dynamic filters in body
    """

    try:
        # Safe extraction when body is None
        extra_dimensions = body.extra_dimensions if body else []
        filters = body.filters.model_dump(exclude_none=True) if body and body.filters else {}

        result = await ChurnMetricService.get_churn_metrics(
            db=db,
            level=level,
            extra_dimensions=extra_dimensions,
            filters=filters
        )

        if not result:
            return []

        return result

    except ValueError as ve:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(ve)
        )

    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Internal server error: {str(e)}"
        )

@router.post("/churn/rate/timeline")
async def get_churn_rate(
    current_user: CurrentUser,
    level: str,
    filters: Optional[ChurnFilter] =  Body(None),
    db: AsyncSession = Depends(get_db),

):
    try:
        return await ChurnMetricService.get_churn_rate(
            db=db,
            level=level,
            filters= filters.model_dump(exclude_none=True) if filters else None

        )
    except ValueError as ve:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(ve)
        )

    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Internal server error: {str(e)}"
        )
