from ..models.gold_layer import SubscriptionRevenueMV,MVCaseData
from ..models.ml_layer import SubscriptionRevenueLabeled
from sqlalchemy import select, func, distinct, and_,text,case


# Base level dimensions
CHURN_LEVEL_DIMENSIONS = {
    "overall": [],
    "bu": ["bu_name"],
    "product": ["product_name"],
    "sub_product": ["sub_product_name"],
    "product_item": ["product_item_name"],
}


SUBSCRIPTION_DIMENSION_REGISTRY = {
    "division": ["division_name"],
    "bu": ["bu_id", "bu_name"],
    "product": ["product_name"],
    "sub_product": ["sub_product_name"],
    "product_item": ["product_item_name"],
    "month": ["date_key"],
    "country": ["country_code", "country"],
    "quarter":["quarter"],
    "churn_month":["churn_month"],
    "churn_status":["churn_status"],
    "customer":["customer","customer_name"]
}

# -----------------------------
# Aggregation Registry
# -----------------------------
SUBSCRIPTION_AGGREGATION_REGISTRY = {
    "total_revenue": lambda: func.sum(
        SubscriptionRevenueMV.revenue
    ).label("total_revenue"),

    "total_customer": lambda: func.count(
    distinct(
        case(
            (SubscriptionRevenueMV.revenue.isnot(None), SubscriptionRevenueMV.customer_key),
            else_=None
        )
    )
).label("total_customer"),
 "total_bu": lambda: func.count(
    distinct(
        
         SubscriptionRevenueMV.bu_name
           
    )
).label("total_bu"),

    "total_product": lambda: func.count(
        distinct(SubscriptionRevenueMV.product_name)
    ).label("total_product"),

    "total_subproduct": lambda: func.count(
        distinct(SubscriptionRevenueMV.sub_product_name)
    ).label("total_subproduct"),

    "total_product_item": lambda: func.count(
        distinct(SubscriptionRevenueMV.product_item_name)
    ).label("total_product_item"),

    "average_revenue":lambda: func.avg(
        SubscriptionRevenueMV.revenue
    ).label("average_revenue")
}

# -----------------------------
# Level Config
# -----------------------------
SUBSCRIPTION_LEVEL_CONFIG = {
    "overall": {
        "dimensions": [],
        "default_metrics": [
            "total_revenue",
            "total_customer",
        ],
    },
    
    "division": {
        "dimensions": SUBSCRIPTION_DIMENSION_REGISTRY["division"],
        "default_metrics": [
            "total_revenue",
            "total_customer",
            "total_bu",
            "total_product",
            "average_revenue"
        ],
    },
    "bu": {
        "dimensions": SUBSCRIPTION_DIMENSION_REGISTRY["bu"],
        "default_metrics": [
            "total_revenue",
            "total_customer",
            "total_product",
            "average_revenue"
        ],
    },
    "product": {
        "dimensions": SUBSCRIPTION_DIMENSION_REGISTRY["product"],
        "default_metrics": [
            "total_revenue",
            "total_subproduct",
            "total_product_item",
            "total_customer",
            "average_revenue"
        ],
    },
    "sub_product": {
        "dimensions": SUBSCRIPTION_DIMENSION_REGISTRY["sub_product"],
        "default_metrics": [
            "total_revenue",
            "total_product_item",
            "total_customer",
            "average_revenue"
        ],
    },

    "product_item": {
        "dimensions": SUBSCRIPTION_DIMENSION_REGISTRY["product_item"],
        "default_metrics": [
            "total_revenue",
            "total_customer",
            "average_revenue"
        ],
    }
}


CASE_LEVEL_MAP = {
    "overall": None,
    "division": MVCaseData.Division,
    "bu": MVCaseData.ServiceBusinessUnit,
    "main_product": MVCaseData.MainProductName,
    "sub_product": MVCaseData.SubProductName,
    "product_item": MVCaseData.ProductItemName,
}

CASE_METRIC_MAP = {
    "status": MVCaseData.Status,
    "contact_channel": MVCaseData.ContactChannel,
    "case_type":MVCaseData.CaseType,
    "opened_yyyymm":MVCaseData.Opened_YYYYMM,
    "resolved_yyyymm":MVCaseData.Resolved_YYYYMM
}


#Churn Analysis Query Builder Mapping
CHURN_LEVEL_MAP = {
    "overall": None,
    "division": SubscriptionRevenueLabeled.Division,
    "business_unit": SubscriptionRevenueLabeled.Business_Unit,
    "main_product": SubscriptionRevenueLabeled.Main_Product_Name,
    "sub_product": SubscriptionRevenueLabeled.Sub_Product_Name,
    "product_item": SubscriptionRevenueLabeled.Product_Item_Name,
}

CHURN_METRIC_MAP = {
    "country_code": SubscriptionRevenueLabeled.Customer_Country_Code,
}




