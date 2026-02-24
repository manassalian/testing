from fastapi import APIRouter
from .endpoints import (admin,auth,export_data,support_case,bu,div,geography,
user,product,customer,subscription_revenue,churn_analysis,dim_date,risk_analysis, customer_analysis)


api_router = APIRouter()

api_router.include_router(admin.router)
api_router.include_router(auth.router)
api_router.include_router(export_data.router)
api_router.include_router(support_case.router)
api_router.include_router(div.router)
api_router.include_router(bu.router)
api_router.include_router(geography.router)
api_router.include_router(user.router)
api_router.include_router(customer.router)
api_router.include_router(product.router)
api_router.include_router(subscription_revenue.router)
api_router.include_router(churn_analysis.router)
api_router.include_router(dim_date.router)
api_router.include_router(risk_analysis.router)
api_router.include_router(customer_analysis.router)



