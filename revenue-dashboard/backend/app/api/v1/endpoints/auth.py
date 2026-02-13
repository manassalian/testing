from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from ....util.token import TokenService
from ....services.user_account import UserService
import logging
from .deps import get_db
from fastapi.responses import JSONResponse
from ....core.security import create_access_token,get_password_hash
from datetime import timedelta
from ....config import get_settings
from ....schemas.user_account import UserAccountCreate
from ....util.user import register_sso_user
import uuid
logger = logging.getLogger(__name__)
settings = get_settings()
router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/token")
async def login(session: AsyncSession = Depends(get_db), client_user=Depends(TokenService.authenticate_client)):
    try:
        # Authenticate user based on auth_token
        email = client_user.get("email")

        user = await UserService.get_user_by_email(email=email, db=session)

        if not user:
            print("User Doesnt Exists Creating it")
            # If user does not exist, register them
            user_data = {
                "email": email,
                "secret_key":   get_password_hash(email[::-1]),
                "role": "user",
                "can_access_all": False,
                "is_active": True
            }
            register_instance = UserAccountCreate(**user_data)
            user_new = await register_sso_user(register_instance, session)
            if user_new:
                logger.info("User  registered successfully")
            else:
                logger.error("Failed to register user ")
                raise HTTPException(status_code=500, detail="Failed to register user")

        user = await UserService.get_user_by_email(email=email, db=session)

        # Generate access and refresh tokens
        print(f"DEBUG: User object attributes: {dir(user)}")
        print(f"DEBUG: User email: {user.email}")
        access_token = create_access_token(
            email=user.email,
            expires_delta=timedelta(
                minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES),
        )

        bu_mapping = await UserService.get_bu_by_user_email(
            db=session,
            user_email=email,
        )

        if not bu_mapping:
            raise HTTPException(
                status_code=404,
                detail="BU mapping not found for user",
            )

        response = JSONResponse(content={
            "access_token": access_token,
            "token_type": "bearer",
            "bu_id"    : bu_mapping.bu_id,
            "bu_name"  : bu_mapping.bu_name,
            "div_id"   : bu_mapping.div_id,
            "div_name" : bu_mapping.div_name
        })

        return response
    except Exception:
        logger.exception("Failed to authenticate user", exc_info=True)
        raise HTTPException(
            status_code=401, detail="Invalid authentication token")
