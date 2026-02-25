from fastapi import APIRouter, Depends, Body, HTTPException,Query
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Optional,List
import logging
from .deps import CurrentUser, get_db
from ....services.subscription_revenue import SubscriptionRevenueService
from ....schemas.subscription_revenue import RevenueMetricResponse, SubscriptionRevenueFilter

router = APIRouter(prefix="/subscription_revenue", tags=["Subscription-Revenue"])

@router.post("/metrics", response_model=List[RevenueMetricResponse],response_model_exclude_none=True)
async def get_revenue_metrics(
    current_user: CurrentUser,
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
    """"""
    Retrieve aggregated subscription revenue metrics based on the selected aggregation level.
    
    This endpoint calculates subscription revenue metrics grouped by the specified 
    aggregation level, with optional additional dimensions, metrics, and filtering criteria.
    
    Parameters
    ----------
        level : str (required)
            Defines the primary aggregation level for revenue calculation.
        Allowed values:
            - overall      : Aggregated across all data
            - bu           : Grouped by business unit
            - product      : Grouped by product
            - sub_product  : Grouped by sub-product
            -product_item  : Grouped by product item

    extra_dimensions : list[str] (optional)
        Additional fields to further segment the aggregation results.
        Supported values:
            - month
            - quarter
            - country
            - product_item

    extra_metrics : list[str] (optional)
        Additional metrics to include in the response.
        Supported values:
            - total_revenue
            - total_customer
            - total_product
            - total_subproduct
            - total_product_item
            - average_revenue

    filters : SubscriptionRevenueFilter (optional, request body)
        Filter criteria to restrict the dataset before aggregation.
        Example filters may include:
            - date range (start_date, end_date)
            - country
            - product or business unit constraints

        Returns
        -------
        List[RevenueMetricResponse]
            A list of aggregated revenue metric objects based on the selected
            level, dimensions, and filters.
        
        Notes
        -----
        - Query parameters control grouping and metric selection.
        - Request body filters narrow down the dataset before aggregation.
        - Fields with null values are excluded from the response.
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
