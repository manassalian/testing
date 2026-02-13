from fastapi import APIRouter, Depends, Query, Body,HTTPException,status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List, Optional, Dict, Any
from ....schemas.churn_analysis import ChurnMetricResponse,ChurnRequest
from ....services.churn_analysis import ChurnAnalyticsService
from .deps import CurrentUser, get_db

router = APIRouter(prefix="/analytics", tags=["Churn Analytics"])

@router.post(
    "/churn",
    response_model=List[ChurnMetricResponse],
    response_model_exclude_none=True
)
async def get_churn_metrics(
        current_user: CurrentUser,
        level: str = Query(..., description="Aggregation level: overall, bu, product, sub_product, product_item"),
        body: Optional[ChurnRequest] = Body(None),
        db: AsyncSession = Depends(get_db)
):
    """
    Compute churn metrics dynamically with:
    - level: query param
    - extra_dimensions: additional group-by columns in body (e.g., churn_month, churn_status)
    - filters: dynamic filters in body
    """
    try:
        result = await ChurnAnalyticsService.get_churn_metrics(
            db=db,
            level=level,
            extra_dimensions=body.extra_dimensions,
            filters=body.filters
        )

        if not result:
            # Optional: return 204 No Content if no rows found
            return []

        return result

    except ValueError as ve:
        # Handle known validation errors (e.g., invalid level or invalid extra dimension)
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(ve)
        )

    except Exception as e:
        # Catch-all for unexpected errors
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Internal server error: {str(e)}"
        )