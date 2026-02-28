from numpy import average
from sqlalchemy.ext.asyncio import AsyncSession
from ..repositories.customer_analysis import (
    CustomerAnalysisRepository
)
from ..schemas.customer_analysis import CaseDataFilterSchema,ChurnFilterSchema,ChurnPredictionRecord,ChurnPredictionResponse
from typing import List,Dict,Optional
import logging

logger = logging.getLogger(__name__)



class CustomerAnalysisService:

    DEFAULT_LIMIT = 500
    MAX_LIMIT = 500

    @staticmethod
    async def get_customers(
        session: AsyncSession,
        page: int = 1,
        limit: int = 500,
        division: Optional[str] = None,
        bu: Optional[str] = None,
        main_product: Optional[str] = None,
        product: Optional[str] = None,
        product_item: Optional[str] = None,
        customer_id: Optional[str] = None,
        customer_name: Optional[str] = None,
        sort_by: Optional[str] = "total_revenue",
        sort_order: Optional[str] = "desc",
    ):
        try:
            if page < 1:
                page = 1

            if limit > CustomerAnalysisService.MAX_LIMIT:
                limit = CustomerAnalysisService.MAX_LIMIT

            return await CustomerAnalysisRepository.get_paginated_customer_revenue(
                session=session,
                page=page,
                limit=limit,
                division=division,
                bu=bu,
                main_product=main_product,
                product=product,
                product_item=product_item,
                customer_id=customer_id,
                customer_name=customer_name,
                sort_by=sort_by,
                sort_order=sort_order,
            )
        except Exception as e:
            raise e

    @staticmethod
    async def get_customer_monthly_revenue(
            session: AsyncSession,
            customer: str,
            start_month: str = None,
            end_month: str = None,
            customer_name: str = None,
            product_item: str = None
    ):
        try:
            data = await CustomerAnalysisRepository.get_customer_monthly_revenue(
                session=session,
                customer=customer,
                start_month=start_month,
                end_month=end_month,
                customer_name=customer_name,
                product_item=product_item
            )

            total_revenue = sum(row["total_revenue"] for row in data)
            return {
                "data": data,
                "total_revenue": total_revenue
            }
        except Exception as e:
            raise e

    @staticmethod
    async def get_case_data(
            session: AsyncSession,
            filters: CaseDataFilterSchema,
    ) -> List[Dict]:
        try:
            return await CustomerAnalysisRepository.get_filtered_case_data(session, filters)
        except Exception as e:
            logger.exception("Unexpected error in MVCaseDataService")
            raise e

        except Exception as e:
            raise e

    @staticmethod
    async def get_churn_predictions(
        session: AsyncSession,
        filters: ChurnFilterSchema,
    ) -> ChurnPredictionResponse:
        try:
            raw_data = await CustomerAnalysisRepository.get_churn_predictions(
                session=session,
                filters=filters,
            )

            if not raw_data:
                # Return an empty but valid response
                identifier = filters.customer_id or filters.customer_name or ""
                return ChurnPredictionResponse(
                    customer=identifier,
                    customer_name=identifier,
                    records=[],
                    total_records=0,
                )

            records = [ChurnPredictionRecord(**row) for row in raw_data]

            return ChurnPredictionResponse(
                customer=records[0].customer,
                customer_name=records[0].customer_name,
                records=records,
                total_records=len(records),
            )

        except Exception as e:
            logger.error("Error in ChurnAnalysisService.get_churn_predictions")
            raise e
