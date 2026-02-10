from fastapi import APIRouter
from .endpoints import admin,auth,export_data,support_case,bu,div,geography,user,product,customer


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



