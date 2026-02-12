from fastapi import APIRouter, Depends, HTTPException, Security
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.responses import JSONResponse
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Any
from .deps import get_db
from ....config import get_settings
from ....schemas.user_account import UserAccountCreate
from ....services.user_account import UserService
import logging

router = APIRouter(prefix="/admin", tags=["admin"])

logger = logging.getLogger(__name__)
settings = get_settings()
security = HTTPBearer()
TOKEN = settings.SUPER_USER


def verify_token(credentials: HTTPAuthorizationCredentials = Security(security)):
    if credentials.credentials != TOKEN:
        raise HTTPException(status_code=403, detail="Forbidden: Invalid token")
    return True


@router.post("/register")
async def register_users(
    register: UserAccountCreate,
    credentials: HTTPAuthorizationCredentials = Security(security),
    db: AsyncSession = Depends(get_db)
) -> Any:
    # Verify token first
    if not verify_token(credentials):
        return JSONResponse(
            status_code=403,
            content={
                "status": 403,
                "message": "Forbidden: You do not have permission to access this resource."
            }
        )

    try:
        # Check if user already exists
        existing_user = await UserService.get_user_by_email(db, register.email)
        if existing_user:
            return JSONResponse(
                status_code=409,
                content={"status": 409, "message": "User already exists"}
            )
    except Exception as e:
        logger.error(f"Error checking existing user: {e}")
        raise HTTPException(
            status_code=500, detail="Unable to check if the user already exists"
        )

    try:
        # Create the new user
        created_user = await UserService.create_user(db, register)
        if not created_user:
            raise HTTPException(
                status_code=500, detail="Failed to create user"
            )
        return JSONResponse(
            status_code=201,
            content={"status": 201, "message": "User Created"}
        )
    except Exception as e:
        logger.error(f"Error creating user: {e}")
        raise HTTPException(
            status_code=500, detail="Unable to insert data into the database"
        )
