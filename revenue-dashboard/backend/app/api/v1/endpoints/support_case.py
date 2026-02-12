from typing import List, Optional, Dict, Any
from fastapi import APIRouter, Depends,HTTPException,Body
from sqlalchemy.ext.asyncio import AsyncSession
from ....services.support_case import CaseService
from ....schemas.support_case import  CaseStatusFilter,CaseMetricType,CaseMetricGroupedResponse
from .deps import get_db,CurrentUser
import logging

router = APIRouter(prefix="/support_case", tags=["support-case-data"])

@router.post("/case/statistics", response_model=CaseMetricGroupedResponse)
async def get_case_stats(
        current_user: CurrentUser,
        filters: Optional[CaseStatusFilter] = None,
        metric_type: CaseMetricType = Body(
            ...,
            description="Field used to group case statistics"
        ),
    db: AsyncSession = Depends(get_db)
):
    """
    Returns count of cases grouped by status with optional filters.
    """
    try:
        # Convert Pydantic model to dict and filter out None values
        filters_dict: Dict[str, Any] = {}
        if filters:
            for key, value in filters.model_dump(exclude_none=True).items():
                # Convert 2-element lists to tuples for range filters
                if isinstance(value, list) and len(value) == 2 and key in ['Opened_YYYYMM','Resolved_YYYYMM']:
                    filters_dict[key] = tuple(value)
                else:
                    filters_dict[key] = value

        # Call the service layer
        result = await CaseService.get_case_statistics(db=db, metric_name=metric_type,filters=filters_dict)

        return result

    except HTTPException:
        # Re-raise HTTP exceptions directly
        raise

    except Exception as e:
        # Log the error and return a 500 response
        logging.error(f"Failed to get case status distribution: {e}", exc_info=True)
        raise HTTPException(
            status_code=500,
            detail="Internal server error while fetching case status distribution."
        )

