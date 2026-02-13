from fastapi import APIRouter, Depends, Body, HTTPException,Query
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Optional, Dict, Any,List
import logging
# TODO: Re-enable authentication after API integration testing
# from .deps import CurrentUser, get_db
from .deps import get_db
from ....services.subscription_revenue import SubscriptionRevenueService
from ....schemas.subscription_revenue import RevenueMetricResponse, SubscriptionRevenueFilter

router = APIRouter(prefix="/subscription_revenue", tags=["subscription-revenue"])

@router.post("/metrics", response_model=List[RevenueMetricResponse],response_model_exclude_none=True)
async def get_revenue_metrics(
    # TODO: Re-enable authentication - current_user: CurrentUser,
    level: str = Query(..., description="Aggregation level"),
    extra_dimensions: list[str] = Query(default=[]),
    extra_metrics: list[str] = Query(default=[]),
    filters: Optional[SubscriptionRevenueFilter] = Body(None, description="Filter criteria"),
    db: AsyncSession = Depends(get_db)
):
    """
    Returns aggregated subscription revenue metrics for a given level
    with optional filters in the request body.

    level:
        overall | bu | product | sub_product

    extra_dimensions:
        month | country | product_item|quarter

    extra_metrics:
        total_revenue
        total_customer
        total_product
        total_subproduct
        total_product_item
        average_revenue
    """
    try:

        return await SubscriptionRevenueService.get_metrics(
            db=db,
            level=level,
            extra_dimensions=extra_dimensions,
            extra_metrics=extra_metrics,
            filters=filters,
        )

    except HTTPException:
        raise
    except Exception as e:
        logging.error(f"Failed to get revenue metrics: {e}", exc_info=True)
        raise HTTPException(
            status_code=500,
            detail="Internal server error while fetching subscription revenue metrics."
        )
