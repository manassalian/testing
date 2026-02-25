from typing import List, Optional, Dict, Any
from fastapi import APIRouter, Depends,HTTPException,Body,Query
from sqlalchemy.ext.asyncio import AsyncSession
from ....services.support_case import CaseMetricService
from ....schemas.support_case import  CaseStatusFilter,CaseMetricResponse
from .deps import get_db,CurrentUser
import logging

router = APIRouter(prefix="/support_case", tags=["support-case-data"])

@router.post(
    "/metric-report",
    response_model=list[CaseMetricResponse],
    response_model_exclude_none=True
)
async def get_metric_report(
    current_user: CurrentUser,
    level: str = Query(
        ...,
        description="overall | bu | main_product | sub_product | product_item"
    ),
    metric_name: Optional[str] = Query(
        None,
        description="status | contact_channel | case_type"
    ),
    filters: Optional[CaseStatusFilter] = Body(None),
    db: AsyncSession = Depends(get_db),
):
    """
    Retrieve aggregated case metrics based on the selected aggregation level.

    This endpoint generates a case metrics report grouped by the specified
    aggregation level. Optionally, results can be further categorized by a
    specific metric name and filtered using request body criteria.

    Parameters
    ----------
    level : str (required)
        Defines the primary aggregation level for the case report.
        Allowed values:
            - overall       : Aggregated across all data
            - bu            : Grouped by business unit
            - main_product  : Grouped by main product
            - sub_product   : Grouped by sub-product
            - product_item  : Grouped by product item

    metric_name : str (optional)
        Specifies an additional metric category for breakdown within the selected level.
        Supported values:
            - status
            - contact_channel
            - case_type

    filters : CaseStatusFilter (optional, request body)
        Filter criteria to restrict the dataset before aggregation.
        Example filters may include:
            - date range (start_date, end_date)
            - business unit
            - product hierarchy
            - case status or type constraints

    Returns
    -------
    List[CaseMetricResponse]
        A list of aggregated case metric records based on the selected
        level, optional metric grouping, and applied filters.

    Error Responses
    ---------------
    400 Bad Request
        Returned when invalid parameter values are provided.

    500 Internal Server Error
        Returned when an unexpected error occurs during processing.

    Notes
    -----
    - Query parameters control aggregation level and metric grouping.
    - Request body filters are applied before aggregation.
    - Fields with null values are excluded from the response.
    """

    try:
        return await CaseMetricService.get_metric_report(
            db=db,
            level=level,
            metric_name=metric_name,
            filters=filters.model_dump(exclude_none=True) if filters else None,
        )
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception:
        raise HTTPException(status_code=500, detail="Internal server error")

