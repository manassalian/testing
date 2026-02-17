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
    Retrieve churn metrics aggregated by the specified level.

    This endpoint computes churn statistics for customers, allowing
    dynamic aggregation and filtering.

    Parameters:
    - **level** (str, query param): Defines the aggregation level.
      Options: 'overall', 'business_unit', 'main_product', 'sub_product', 'product_item'.
    - **body** (ChurnRequest, optional):
        - `extra_dimensions` (List[str], optional): Additional columns to group by.
        - `filters` (ChurnFilter, optional): Dynamic filters to apply on the data.


    Returns:
    - List[ChurnMetricResponse]: A list of churn metrics including:
        - `churned_customers`: Number of churned customers
        - `active_customers`: Number of active customers
        - `total_customers`: Total number of customers
        - `churn_rate_percent`: Churn rate as a percentage
        - `active_customer_percent`: Active customer percentage
        - Optional fields depending on aggregation: `business_unit`, `main_product`,
          `sub_product`, `product_item`, `country_code`

    Raises:
    - HTTP 400: If invalid input or filters are provided.
    - HTTP 500: For unexpected internal server errors.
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
    """
        Retrieve the churn rate timeline for the specified aggregation level.

        This endpoint returns a chronological view of churn rates, optionally filtered
        by various customer, product, and business attributes.

        Parameters:
        - **level** (str): Aggregation level for the churn rate timeline.
          Options: 'overall', 'business_unit', 'main_product', 'sub_product', 'product_item'.
        - **filters** (ChurnFilter, optional): Dynamic filters to narrow down results, including:
            - `Month`, `Business_Unit`, `Customer_Country_Code`, `Main_Product_Name`,
              `Sub_Product_Name`, `Product_Item_Name`, `Churn_Status`, `Churn_Month`
        -

        Returns:
        - JSON object: Chronological churn rate data based on the aggregation level
          and applied filters.

        Raises:
        - HTTP 400: If input filters are invalid.
        - HTTP 500: For unexpected internal server errors.
        """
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
