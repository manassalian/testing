import logging
from datetime import timedelta
from typing import Any
from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.ext.asyncio import AsyncSession
from ....config import get_settings
from ....core.security import create_access_token,get_password_hash,verify_password
from ....schemas.user_account import Login, Token,UserAccountUpdate,UserAccountBase,UserBUMappingBase
from ....services.user_account import UserService
# TODO: Re-enable authentication after API integration testing
# from .deps import CurrentUser, get_db
from .deps import get_db


logger = logging.getLogger(__name__)
router = APIRouter(prefix="/user", tags=["user"])
settings = get_settings()

@router.post("/login")
async def login_users(
    login: Login,
    response: Response,
    db: AsyncSession = Depends(get_db)
) -> Token:
    email = login.username
    secret_key = login.secret_key

    try:
        # Fetch user by email
        user = await UserService.get_user_by_email(db, email)
        if not user:
            raise HTTPException(status_code=404, detail="User does not exist")

        # Verify hashed secret_key
        if not verify_password(secret_key, user.secret_key):
            raise HTTPException(status_code=401, detail="Invalid credentials")

        # Create JWT token
        access_token = create_access_token(
            username=email,
            email=user.email,
            expires_delta=timedelta(minutes=settings.TOKEN_EXPIRY_TIME),
        )

        # Optionally set cookie
        response.set_cookie(
            key="access_token",
            value=access_token,
            max_age=settings.COOKIE_EXPIRE_TIME,
        )

        bu_mapping = await UserService.get_bu_by_user_email(
            db=db,
            user_email=email,
        )

        if not bu_mapping:
            raise HTTPException(
                status_code=404,
                detail="BU mapping not found for user",
            )

        return Token(access_token=access_token,bu_id=bu_mapping.bu_id,bu_name=bu_mapping.bu_name,div_id=bu_mapping.div_id,div_name=bu_mapping.div_name)

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Unable to process login request: {e}")
        raise HTTPException(status_code=500, detail="Unable to process login request")

@router.get("/get-user")
async def get_user() -> Any:  # TODO: Re-enable - current_user: CurrentUser
    # TODO: Re-enable authentication - return current_user
    return {"message": "Authentication disabled for testing"}

@router.patch("/update/{user_id}")
async def admin_update_user(
    user_id: str,
    updates: UserAccountUpdate,
    # TODO: Re-enable - current_user: CurrentUser,
    db: AsyncSession = Depends(get_db),
) -> UserAccountBase:
    # TODO: Re-enable authorization check
    # if current_user.role != "admin":
    #     raise HTTPException(status_code=403, detail="Not authorized")

    try:
        user = await UserService.update_user(db, user_id, updates)
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        return user
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Admin update failed for {user_id}: {e}")
        raise HTTPException(status_code=500, detail="Unable to update user")

@router.get("/get-bu/{user_email}")
async def get_bu_for_current_user(
    user_email:str,
    # TODO: Re-enable - current_user: CurrentUser,
    db: AsyncSession = Depends(get_db),
) -> UserBUMappingBase:
    """
    Get BU mapping for current logged-in user
    """
    try:
        bu_mapping = await UserService.get_bu_by_user_email(
            db=db,
            user_email=user_email,
        )

        if not bu_mapping:
            raise HTTPException(
                status_code=404,
                detail="BU mapping not found for user",
            )

        return bu_mapping

    except HTTPException:
        raise
    except Exception as e:
        logger.error(
            f"Unable to fetch BU mapping for user {user_email}: {e}"
        )
        raise HTTPException(
            status_code=500,
            detail="Unable to fetch BU mapping",
        )








