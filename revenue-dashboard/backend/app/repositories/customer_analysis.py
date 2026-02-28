from ..models.ml_layer import SubscriptionRevenueLabeled,RFChurnPrediction as RFChurnPredictions
from ..models.gold_layer import MVCaseData
from ..schemas.customer_analysis import CaseDataFilterSchema,ChurnFilterSchema
from typing import Dict, Any, List, Optional, Tuple
from sqlalchemy import select, func, distinct, and_,cast
from sqlalchemy.types import Integer
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.exc import SQLAlchemyError
import logging

logger = logging.getLogger(__name__)


class CustomerAnalysisRepository:

    @classmethod
    async def get_paginated_customer_revenue(
            cls,
            session: AsyncSession,
            page: int,
            limit: int,
            division: Optional[str] = None,
            bu: Optional[str] = None,
            main_product: Optional[str] = None,
            product: Optional[str] = None,
            product_item: Optional[str] = None,
            customer_id: Optional[str] = None,
            customer_name: Optional[str] = None,
            sort_by: Optional[str] = "total_revenue",
            sort_order: Optional[str] = "desc",
    ) -> Dict[str, Any]:

        try:
            offset = (page - 1) * limit

            # Build filter conditions
            filters = []
            if division:
                filters.append(SubscriptionRevenueLabeled.Division == division)
            if bu:
                filters.append(SubscriptionRevenueLabeled.Business_Unit == bu)
            if main_product:
                filters.append(SubscriptionRevenueLabeled.Main_Product_Name == main_product)
            if product:
                filters.append(SubscriptionRevenueLabeled.Main_Product_Name == product)
            if product_item:
                filters.append(SubscriptionRevenueLabeled.Product_Item_Name == product_item)
            if customer_id:
                filters.append(SubscriptionRevenueLabeled.Customer.ilike(f"%{customer_id}%"))
            if customer_name:
                filters.append(SubscriptionRevenueLabeled.Customer_Name.ilike(f"%{customer_name}%"))

            # Map sort_by to aggregated columns
            sort_map = {
                "total_revenue": func.sum(SubscriptionRevenueLabeled.Revenue),
                "division_count": func.count(distinct(SubscriptionRevenueLabeled.Division)),
                "business_unit_count": func.count(distinct(SubscriptionRevenueLabeled.Business_Unit)),
                "product_count": func.count(distinct(SubscriptionRevenueLabeled.Main_Product_Name)),
                "product_item_count": func.count(distinct(SubscriptionRevenueLabeled.Product_Item_Name)),
            }

            # Default to total_revenue if sort_by is invalid or None
            sort_key = sort_by or "total_revenue"
            sort_col = sort_map.get(sort_key, func.sum(SubscriptionRevenueLabeled.Revenue))

            # Apply sort order
            order_expr = sort_col.asc() if sort_order == "asc" else sort_col.desc()

            base_query = (
                select(
                    SubscriptionRevenueLabeled.Customer.label("customer"),
                    SubscriptionRevenueLabeled.Customer_Name.label("customer_name"),
                    func.array_agg(
                        distinct(SubscriptionRevenueLabeled.Division)
                    ).label("divisions"),
                    func.count(
                        distinct(SubscriptionRevenueLabeled.Division)
                    ).label("division_count"),
                    func.array_agg(
                        distinct(SubscriptionRevenueLabeled.Business_Unit)
                    ).label("business_units"),
                    func.count(
                        distinct(SubscriptionRevenueLabeled.Business_Unit)
                    ).label("business_unit_count"),
                    func.count(
                        distinct(SubscriptionRevenueLabeled.Main_Product_Name)
                    ).label("product_count"),
                    func.array_agg(
                        distinct(SubscriptionRevenueLabeled.Main_Product_Name)
                    ).label("products"),
                    func.count(
                        distinct(SubscriptionRevenueLabeled.Product_Item_Name)
                    ).label("product_item_count"),
                    func.array_agg(
                        distinct(SubscriptionRevenueLabeled.Product_Item_Name)
                    ).label("product_items"),
                    func.sum(
                        SubscriptionRevenueLabeled.Revenue
                    ).label("total_revenue"),
                    func.avg(
                        SubscriptionRevenueLabeled.Revenue
                    ).label("average_revenue"),
                )
                .group_by(
                    SubscriptionRevenueLabeled.Customer,
                    SubscriptionRevenueLabeled.Customer_Name,
                )
                .order_by(order_expr)
            )

            # Apply filters to base query
            if filters:
                base_query = base_query.where(and_(*filters))

            # Total grouped customers (with same filters)
            count_subquery = (
                select(
                    SubscriptionRevenueLabeled.Customer,
                    SubscriptionRevenueLabeled.Customer_Name,
                )
                .group_by(
                    SubscriptionRevenueLabeled.Customer,
                    SubscriptionRevenueLabeled.Customer_Name,
                )
            )

            if filters:
                count_subquery = count_subquery.where(and_(*filters))

            count_subquery = count_subquery.subquery()

            total_result = await session.execute(
                select(func.count()).select_from(count_subquery)
            )
            total_records = total_result.scalar_one()

            # Always apply pagination
            result = await session.execute(
                base_query.limit(limit).offset(offset)
            )

            rows = result.fetchall()

            data = [
                {
                    "customer": row.customer,
                    "customer_name": row.customer_name,
                    "divisions": row.divisions or [],
                    "division_count": row.division_count,
                    "business_units": row.business_units or [],
                    "business_unit_count": row.business_unit_count,
                    "product_count": row.product_count,
                    "products": row.products or [],
                    "product_item_count": row.product_item_count,
                    "product_items": row.product_items or [],
                    "total_revenue": float(row.total_revenue or 0),
                    "average_revenue": float(row.average_revenue or 0),
                }
                for row in rows
            ]

            # Always return paginated response structure
            return {
                "page": page,
                "limit": limit,
                "total_records": total_records,
                "total_pages": (total_records + limit - 1) // limit,
                "has_next": page * limit < total_records,
                "has_previous": page > 1,
                "data": data,
            }

        except Exception as e:
            raise e

    @classmethod
    async def get_customer_monthly_revenue(
            cls,
            session: AsyncSession,
            customer: str,
            start_month: Optional[int] = None,
            end_month: Optional[int] = None,
            customer_name: Optional[str] = None,
            product_item: Optional[str] = None
    ) -> List[Dict]:
        try:
            if not customer:
                raise ValueError("Customer filter is mandatory.")

            # Cast Month to Integer in filters
            month_col = cast(SubscriptionRevenueLabeled.Month, Integer)

            filters = [SubscriptionRevenueLabeled.Customer == customer]

            if start_month and end_month:
                filters.append(month_col.between(start_month, end_month))
            elif start_month:
                filters.append(month_col >= start_month)
            elif end_month:
                filters.append(month_col <= end_month)

            if customer_name:
                filters.append(SubscriptionRevenueLabeled.Customer_Name == customer_name)
            if product_item:
                filters.append(SubscriptionRevenueLabeled.Product_Item_Name == product_item)

            if not product_item:
                query = (
                    select(
                        SubscriptionRevenueLabeled.Customer.label("customer"),
                        SubscriptionRevenueLabeled.Customer_Name.label("customer_name"),
                        month_col.label("month"),  # cast month in select as well
                        func.sum(SubscriptionRevenueLabeled.Revenue).label("total_revenue")
                    )
                    .where(and_(*filters))
                    .group_by(
                        SubscriptionRevenueLabeled.Customer,
                        SubscriptionRevenueLabeled.Customer_Name,
                        month_col
                    )
                    .order_by(month_col)
                )
            else:
                query = (
                    select(
                        SubscriptionRevenueLabeled.Customer.label("customer"),
                        SubscriptionRevenueLabeled.Customer_Name.label("customer_name"),
                        month_col.label("month"),  # cast month in select as well
                        func.sum(SubscriptionRevenueLabeled.Revenue).label("total_revenue"),
                        SubscriptionRevenueLabeled.Product_Item_Name.label("product_item")
                    )
                    .where(and_(*filters))
                    .group_by(
                        SubscriptionRevenueLabeled.Customer,
                        SubscriptionRevenueLabeled.Customer_Name,
                        month_col,
                        SubscriptionRevenueLabeled.Product_Item_Name
                    )
                    .order_by(month_col)
                )
            result = await session.execute(query)
            rows = result.fetchall()

            data = [
                {
                    "customer": row.customer,
                    "customer_name": row.customer_name,
                    "product_item": row.product_item if product_item else None,
                    "month": int(row.month),
                    "total_revenue": float(row.total_revenue or 0)
                }
                for row in rows
            ]

            return data

        except SQLAlchemyError as e:
            logger.exception("Database error in CustomerAnalysisRepository")
            raise e
        except Exception as e:
            logger.exception("Unexpected error in CustomerAnalysisRepository")
            raise e

    @classmethod
    async def get_filtered_case_data(
            cls,
            session: AsyncSession,
            filters: CaseDataFilterSchema,
    ) -> List[Dict]:
        try:
            ALLOWED_FIELDS = {
                "Opened_YYYYMM", "Resolved_YYYYMM", "CaseType", "Status",
                "ServiceBusinessUnit", "MainProductName", "SubProductName",
                "ProductItemName", "SalesItemNumber", "SalesItemName",
                "ContactChannel", "MasterdataCode", "Account_Name"
            }

            if not filters.Account_Name:
                raise ValueError("Account_Name filter is mandatory.")

            # Mandatory filter
            filter_conditions = [MVCaseData.Account_Name == filters.Account_Name]

            # Opened_YYYYMM range filter
            if filters.Opened_YYYYMM_start and filters.Opened_YYYYMM_end:
                filter_conditions.append(
                    cast(MVCaseData.Opened_YYYYMM, Integer).between(
                        filters.Opened_YYYYMM_start, filters.Opened_YYYYMM_end
                    )
                )
            elif filters.Opened_YYYYMM_start:
                filter_conditions.append(
                    cast(MVCaseData.Opened_YYYYMM, Integer) >= filters.Opened_YYYYMM_start
                )
            elif filters.Opened_YYYYMM_end:
                filter_conditions.append(
                    cast(MVCaseData.Opened_YYYYMM, Integer) <= filters.Opened_YYYYMM_end
                )

            # Resolved_YYYYMM range filter
            if filters.Resolved_YYYYMM_start and filters.Resolved_YYYYMM_end:
                filter_conditions.append(
                    cast(MVCaseData.Resolved_YYYYMM, Integer).between(
                        filters.Resolved_YYYYMM_start, filters.Resolved_YYYYMM_end
                    )
                )
            elif filters.Resolved_YYYYMM_start:
                filter_conditions.append(
                    cast(MVCaseData.Resolved_YYYYMM, Integer) >= filters.Resolved_YYYYMM_start
                )
            elif filters.Resolved_YYYYMM_end:
                filter_conditions.append(
                    cast(MVCaseData.Resolved_YYYYMM, Integer) <= filters.Resolved_YYYYMM_end
                )

            # Dynamic optional filters — purely for WHERE clause
            filter_map = {
                "Status": filters.Status,
                "CaseType": filters.CaseType,
                "ServiceBusinessUnit": filters.ServiceBusinessUnit,
                "MainProductName": filters.MainProductName,
                "SubProductName": filters.SubProductName,
                "ProductItemName": filters.ProductItemName,
                "SalesItemNumber": filters.SalesItemNumber,
                "SalesItemName": filters.SalesItemName,
                "ContactChannel": filters.ContactChannel,
                "MasterdataCode": filters.MasterdataCode,
            }
            for field, value in filter_map.items():
                if value is not None:
                    filter_conditions.append(getattr(MVCaseData, field) == value)

            # group_by — independent of filters
            # if group_by not provided, derive from filtered fields as fallback
            if filters.group_by:
                invalid_fields = set(filters.group_by) - ALLOWED_FIELDS
                if invalid_fields:
                    raise ValueError(f"Invalid group_by fields: {invalid_fields}")
                group_by_fields = filters.group_by
                # Ensure Account_Name is always part of group_by
                if "Account_Name" not in group_by_fields:
                    group_by_fields = ["Account_Name"] + group_by_fields
            else:
                # fallback: group by Account_Name + any filtered fields
                group_by_fields = ["Account_Name"] + [
                    field for field, value in filter_map.items() if value is not None
                ]

            # Build select + group columns
            group_columns = [getattr(MVCaseData, field) for field in group_by_fields]

            query = (
                select(
                    *group_columns,
                    func.count(MVCaseData.CaseNumber.distinct()).label("case_count"),
                )
                .where(and_(*filter_conditions))
                .group_by(*group_columns)
                .order_by(*group_columns)
            )

            result = await session.execute(query)
            rows = result.fetchall()

            data = [
                {
                    **{field: getattr(row, field) for field in group_by_fields},
                    "case_count": int(row.case_count),
                }
                for row in rows
            ]

            return data

        except SQLAlchemyError as e:
            logger.error("Database error in Customer Analysis Repository")
            raise e
        except Exception as e:
            logger.error("Unexpected error in Customer Analysis Repository")
            raise e

    @classmethod
    async def get_churn_predictions(
            cls,
            session: AsyncSession,
            filters: ChurnFilterSchema,
    ) -> List[Dict[str, Any]]:
        try:
            filter_conditions = []

            if filters.customer_id:
                filter_conditions.append(
                    RFChurnPredictions.Customer == filters.customer_id
                )
            if filters.customer_name:
                filter_conditions.append(
                    RFChurnPredictions.Customer_Name == filters.customer_name
                )
            if filters.product_item:
                filter_conditions.append(
                    RFChurnPredictions.Product_Item_Name == filters.product_item
                )

            query = (
                select(
                    RFChurnPredictions.Customer.label("customer"),
                    RFChurnPredictions.Customer_Name.label("customer_name"),
                    RFChurnPredictions.Product_Item_Name.label("product_item_name"),
                    RFChurnPredictions.Churn_Probability.label("churn_probability"),
                    RFChurnPredictions.Risk_Score_Category.label("risk_score_category"),
                    func.sum(RFChurnPredictions.Revenue).label("total_revenue"),
                )
                .where(and_(*filter_conditions))
                .group_by(
                    RFChurnPredictions.Customer,
                    RFChurnPredictions.Customer_Name,
                    RFChurnPredictions.Product_Item_Name,
                    RFChurnPredictions.Churn_Probability,
                    RFChurnPredictions.Risk_Score_Category,
                )
                .order_by(
                    RFChurnPredictions.Customer,
                    RFChurnPredictions.Product_Item_Name,
                )
            )

            result = await session.execute(query)
            rows = result.fetchall()

            return [
                {
                    "customer": row.customer,
                    "customer_name": row.customer_name,
                    "product_item_name": row.product_item_name,
                    "churn_probability": float(row.churn_probability)
                    if row.churn_probability is not None
                    else None,
                    "risk_score_category": row.risk_score_category,
                    "total_revenue": float(row.total_revenue or 0),
                }
                for row in rows
            ]

        except SQLAlchemyError as e:
            logger.error("Database error in ChurnAnalysisRepository")
            raise e
        except Exception as e:
            logger.error("Unexpected error in ChurnAnalysisRepository")
            raise e