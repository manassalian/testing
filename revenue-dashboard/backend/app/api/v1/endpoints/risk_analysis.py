from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List,Optional
from .deps import CurrentUser, get_db
from ....services.risk_analysis import RiskAnalysisService
from ....schemas.churn_analysis import ChurnRiskFilter,ChurnRiskResponse,RiskPredictionFilterRequest

router = APIRouter(
    prefix="/risk-analysis",
    tags=["Risk Analysis"]
)


@router.post("/risk-bucket", response_model=List[ChurnRiskResponse])
async def get_risk_bucket(
    current_user: CurrentUser,
    filters: Optional[ChurnRiskFilter]=None,
    db: AsyncSession = Depends(get_db),
):
    """
    Returns churn risk bucket aggregation based on dynamic filters.

    Example filters:
    {

            "Business_Unit": ["Retail", "SME"],
            "Risk_Score_Category": ["High", "Medium"],
            "Month": [202501, 202512]

    }
    """

    try:
        return await RiskAnalysisService.get_risk_bucket(
            db=db,
            filters=filters.model_dump(exclude_none=True) if filters else None,
        )

    except RuntimeError as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/risk-predictions/paginated")
async def get_risk_predictions(
    current_user: CurrentUser,
    request: RiskPredictionFilterRequest,
    db: AsyncSession = Depends(get_db),
):
    """
    Retrieve distinct churn prediction records with optional filters and pagination.

        ### Features
        - Supports multiple filter values per field
        - Returns distinct records
        - Offset-based pagination

        ### Notes
        - If no filters are provided, all distinct records are returned.
        - Pagination is controlled using `offset` and `limit`.


    Example Filters
    {
      "business_unit": ["Retail"],
      "main_product_name": ["Internet"],
      "sub_product_name": ["Fiber"],
      "offset": 0,
      "limit": 20
    }

    """
    try:
        return await RiskAnalysisService.get_risk_predictions_paginated(
            db, request
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
