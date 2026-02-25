from typing import Dict, Any, List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from ..repositories.risk_analysis import RiskAnalysisRepository
from ..schemas.churn_analysis import ChurnRiskResponse
import logging

logger = logging.getLogger(__name__)


class RiskAnalysisService:

    @staticmethod
    async def get_risk_predictions_paginated(
            db: AsyncSession,
            request,
    ):
        return await RiskAnalysisRepository.get_risk_predictions_paginated(
            db=db,
            business_unit=request.business_unit,
            main_product_name=request.main_product_name,
            sub_product_name=request.sub_product_name,
            country= request.country,
            offset=request.offset,
            limit=request.limit,
        )

    @staticmethod
    async def get_risk_bucket(
            db: AsyncSession,
            filters: Optional[Dict[str, Any]] = None,
    ) -> List[ChurnRiskResponse]:
        """
        Business layer for fetching risk bucket data.
        Repository already returns validated Pydantic models.
        """
        try:
            # Data is already ChurnRiskResponse objects
            data = await RiskAnalysisRepository.get_risk_bucket(
                db=db,
                filters=filters,
            )

            # Just return as-is (already validated)
            return data

        except ValueError as e:
            logger.error(f"Validation error in service: {e}")
            raise
        except Exception as e:
            logger.error(f"Service error: {e}", exc_info=True)
            raise