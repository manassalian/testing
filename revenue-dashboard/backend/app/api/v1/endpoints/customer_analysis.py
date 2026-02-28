from fastapi import APIRouter, Depends, Query, Body,HTTPException,status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
from ....schemas.customer_analysis import PaginatedCustomerRevenueResponse,CustomerMonthlyRevenueRequest,CustomerMonthlyRevenueResponse,CaseDataFilterSchema,CaseDataResponseSchema,ChurnFilterSchema,ChurnPredictionResponse,CustomerRevenueFilterRequest
from ....services.customer_analysis import CustomerAnalysisService
from .deps import CurrentUser, get_db
import logging

logger = logging.getLogger(__name__)


router = APIRouter(prefix="/customer_analysis", tags=["Customer"])


@router.post(
    "/customers/revenue",
    response_model=PaginatedCustomerRevenueResponse,
    summary="Get paginated customer subscription revenue",
    description="""
        Returns aggregated subscription revenue data grouped by customer.

        - Default limit: 500
        - Maximum limit: 500
        - Use `page` to navigate results
        - Pagination formula: offset = (page - 1) * limit
        - Optionally filter by `division`, `bu`, `main_product`, `product`, and/or `product_item`

        **Filter Parameters:**
        - `division` — Filter by division/region
        - `bu` — Filter by business unit
        - `main_product` — Filter by main product name
        - `product` — Filter by product (alias for main_product)
        - `product_item` — Filter by product item name

        **Special Behavior:**
        - If `customer_id` or `customer_name` is provided, pagination is **disabled** and all results for that customer are returned
        - This allows retrieving complete customer data without page limitations
    """,
    response_description="Paginated list of customer subscription revenue records (or all records if customer-specific filter applied)",
    responses={
        400: {"description": "Invalid request parameters"},
        500: {"description": "Internal server error"},
    }
)
async def get_customers(
        current_user: CurrentUser,
        payload: CustomerRevenueFilterRequest,
        db: AsyncSession = Depends(get_db),
):
    """
    Fetch paginated aggregated subscription revenue grouped by customer.
    Accepts optional filters for division, business unit, main product, product, and product item.
    """
    try:
        return await CustomerAnalysisService.get_customers(
            session=db,
            page=payload.page,
            limit=payload.limit,
            division=payload.division,
            bu=payload.bu,
            main_product=payload.main_product,
            product=payload.product,
            product_item=payload.product_item,
            customer_id=payload.customer_id,
            customer_name=payload.customer_name,
            sort_by=payload.sort_by,
            sort_order=payload.sort_order,
        )

    except ValueError as ve:
        logger.exception("Validation error in customer revenue endpoint")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(ve),
        )

    except Exception as e:
        logger.exception("Unexpected error in customer revenue endpoint")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unexpected error occurred.",
        )

@router.post(
    "/customers/revenue/monthly",
    response_model=CustomerMonthlyRevenueResponse,
    summary="Get monthly revenue for a specific customer ",
    description="""
            Returns aggregated subscription revenue for a given customer.  
            
            - Customer filter is **mandatory**  
            - Optional filters: month range (`start_month` to `end_month`) and `customer_name`  
            - Returns total revenue across all selected months  
""",
    response_description="Monthly revenue data for the customer",
    responses={
        400: {"description": "Invalid request parameters"},
        500: {"description": "Internal server error"},
    }
)
async def get_customer_monthly_revenue(
    current_user: CurrentUser,
    request: CustomerMonthlyRevenueRequest,
    db: AsyncSession = Depends(get_db)
):
    """
    Fetch monthly aggregated revenue for a specific customer with optional filters.
    """

    try:
        return await CustomerAnalysisService.get_customer_monthly_revenue(
            session=db,
            customer=request.customer,
            start_month=request.start_month,
            end_month=request.end_month,
            customer_name=request.customer_name,
            product_item=request.product_item
        )

    except ValueError as ve:
        logger.exception("Validation error in monthly revenue endpoint")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(ve)
        )

    except Exception as e:
        logger.exception("Unexpected error in monthly revenue endpoint")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unexpected error occurred."
        )

@router.post(
    "/customers/case/query",
    response_model=List[CaseDataResponseSchema],
    response_model_exclude_none=True,
    summary="Query Case Data by Account",
    description="""
        Fetch aggregated case counts dynamically based on the provided filters.
        
        **Mandatory Filter:**
        - `Account_Name` — must be provided and non-empty.
        
        **Optional Filters (also act as group-by):**
        Any additional fields provided will be used **both as filters and as group-by dimensions**.
        - `Status` — filter by case status (e.g. `Open`, `Resolved`)
        - `Opened_YYYYMM_Start` — filter by the month the case was opened (e.g. `202401`)
        - `Opened_YYYYMM_End` — filter by the month the case was opened (e.g. `202401`)
        - `Resolved_YYYYMM_Start` — filter by the month the case was resolved (e.g. `202406`)
        - `Resolved_YYYYMM_End` — filter by the month the case was resolved (e.g. `202406`)
        - `CaseType` — filter by type of case
        - `ServiceBusinessUnit` — filter by service business unit
        - `MainProductName` — filter by main product
        - `SubProductName` — filter by sub product
        - `ProductItemName` — filter by product item
        - `SalesItemNumber` — filter by sales item number
        - `SalesItemName` — filter by sales item name
        - `ContactChannel` — filter by contact channel
        - `MasterdataCode` — filter by master data code
        
        **Response:**
        Returns a list of records with the filtered/grouped fields and their corresponding `case_count`.
        Fields not used in the query will be returned as `null`.
        
        **Examples:**
        
        Total cases for an account:
        ```json
        { "Account_Name": "Acme Corp" }
        ```
        
        Open cases per month:
        ```json
        { "Account_Name": "Acme Corp", "Status": "Open", "Opened_YYYYMM_Start": 202401 ,"Opened_YYYYMM_End": 202402}
        ```
        
        Cases by product and status:
        ```json
        { "Account_Name": "Acme Corp", "Status": "Resolved", "MainProductName": "Product A" }
        ```
    """,
    responses={
        200: {"description": "Successfully retrieved aggregated case data."},
        400: {"description": "Validation error — Account_Name missing or invalid field."},
        500: {"description": "Internal server error."},
    },
)
async def query_case_data(
    current_user: CurrentUser,
    filters: CaseDataFilterSchema,
    db: AsyncSession = Depends(get_db),
):
    try:
        return await CustomerAnalysisService.get_case_data(db, filters)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Unexpected error: {str(e)}")


@router.post(
    "/customers/churn/predictions",
    response_model=ChurnPredictionResponse,
    status_code=status.HTTP_200_OK,
    summary="Get churn predictions by customer",
    description=(
        "Returns churn probability, risk category, and revenue per product item "
        "for a given customer. Filter by either customer_id or customer_name."
    ),
)
async def get_churn_predictions(
    current_user: CurrentUser,
    filters: ChurnFilterSchema,
    db: AsyncSession = Depends(get_db),
) -> ChurnPredictionResponse:
    try:
        return await CustomerAnalysisService.get_churn_predictions(
            session=db,
            filters=filters,
        )
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=str(e),
        )
    except Exception as e:
        logger.exception("Unhandled error in  customers/churn/predictions")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Unexpected error: {str(e)}"
        )
