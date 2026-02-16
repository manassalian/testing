from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List,Optional
from .deps import CurrentUser, get_db
from ....services.risk_analysis import RiskAnalysisService
from ....schemas.churn_analysis import ChurnRiskFilter,ChurnRiskResponse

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
            "Month": [6, 24]

    }
    """

    try:
        return await RiskAnalysisService.get_risk_bucket(
            db=db,
            filters=filters.model_dump(exclude_none=True) if filters else None,
        )

    except RuntimeError as e:
        raise HTTPException(status_code=500, detail=str(e))
