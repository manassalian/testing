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
        description="status | contact_channel | case_type | opened_yyyymm | resolved_yyyymm"
    ),
    extra_dimensions: Optional[List[str]] = Query(
        None,
        description="Additional dimensions to group by (e.g., status when grouping by opened_yyyymm)"
    ),
    filters: Optional[CaseStatusFilter] = Body(None),
    db: AsyncSession = Depends(get_db),
):
    try:
        return await CaseMetricService.get_metric_report(
            db=db,
            level=level,
            metric_name=metric_name,
            extra_dimensions=extra_dimensions,
            filters=filters.model_dump(exclude_none=True) if filters else None,
        )
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception:
        raise HTTPException(status_code=500, detail="Internal server error")

