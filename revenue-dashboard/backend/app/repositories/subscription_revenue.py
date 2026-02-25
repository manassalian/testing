from typing import List, Optional, Dict, Any
from sqlalchemy import select, and_
from sqlalchemy.ext.asyncio import AsyncSession
from ..models.gold_layer import  SubscriptionRevenueMV
from ..schemas.subscription_revenue import RevenueMetricResponse
from .queries import (
    SUBSCRIPTION_DIMENSION_REGISTRY,
    SUBSCRIPTION_AGGREGATION_REGISTRY,
    SUBSCRIPTION_LEVEL_CONFIG
)


class SubscriptionRevenueRepository:

    @classmethod
    async def get_metrics(
        cls,
        db: AsyncSession,
        level: str,
        extra_dimensions: Optional[List[str]] = None,
        extra_metrics: Optional[List[str]] = None,
        filters: Optional[Dict[str, Any]] = None,
    ) -> List[RevenueMetricResponse]:

        if level not in SUBSCRIPTION_LEVEL_CONFIG:
            raise ValueError(f"Invalid level: {level}")

        extra_dimensions = extra_dimensions or []
        extra_metrics = extra_metrics or []
        filters = filters or {}

        config = SUBSCRIPTION_LEVEL_CONFIG[level]

        # -----------------------------
        # Build Dimensions
        # -----------------------------
        dimension_names = list(config["dimensions"])

        for dim in extra_dimensions:
            if dim not in SUBSCRIPTION_DIMENSION_REGISTRY:
                raise ValueError(f"Invalid dimension: {dim}")
            dimension_names.extend(SUBSCRIPTION_DIMENSION_REGISTRY[dim])

        # Remove duplicates
        dimension_names = list(dict.fromkeys(dimension_names))

        dimension_columns = [
            getattr(SubscriptionRevenueMV, col)
            for col in dimension_names
        ]

        # -----------------------------
        # Build Aggregations
        # -----------------------------
        metric_names = list(config["default_metrics"])
        metric_names.extend(extra_metrics)

        metric_names = list(dict.fromkeys(metric_names))

        aggregation_columns = []
        for metric in metric_names:
            if metric not in SUBSCRIPTION_AGGREGATION_REGISTRY:
                raise ValueError(f"Invalid metric: {metric}")
            aggregation_columns.append(SUBSCRIPTION_AGGREGATION_REGISTRY[metric]())

        # -----------------------------
        # Build Query
        # -----------------------------
        query = select(*dimension_columns, *aggregation_columns)

        print(query)

        # Convert Pydantic model to dict if necessary
        if hasattr(filters, 'model_dump'):
            # Pydantic v2
            filters_dict = filters.model_dump(exclude_none=True)
        elif hasattr(filters, 'dict'):
            # Pydantic v1
            filters_dict = filters.dict(exclude_none=True)
        else:
            # Already a dict
            filters_dict = filters

        # Apply Filters
        conditions = []
        for col_name, value in filters_dict.items():
            column_attr = getattr(SubscriptionRevenueMV, col_name, None)
            if not column_attr:
                continue

            if isinstance(value, list) and len(value) == 2 and col_name == 'date_key':
                conditions.append(column_attr.between(value[0], value[1]))
            elif isinstance(value, list):
                conditions.append(column_attr.in_(value))
            else:
                conditions.append(column_attr == value)

        if conditions:
            query = query.where(and_(*conditions))

        if dimension_columns:
            query = query.group_by(*dimension_columns)

        result = await db.execute(query)
        rows = result.mappings().all()

        return [RevenueMetricResponse(**row) for row in rows]