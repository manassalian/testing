from typing import Annotated, Any
import jwt
from datetime import datetime
from fastapi import Depends, HTTPException, Security
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from jwt import InvalidTokenError  # PyJWT 2.x puts exceptions at root level
from pydantic import ValidationError
from ....config import get_settings
# from ....db.session import db
from ....services.user_account import UserService
from ....schemas.user_account import UserAccountBase
from ....db.session import get_db

security = HTTPBearer()
settings = get_settings()

# Dependency to get DB session
# async def get_db():
#     try:
#         async for session in db.get_session():
#             yield session
#     finally:
#         await session.close()


# Dependency to get current user from JWT
async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Security(security),
    db=Depends(get_db)
) -> UserAccountBase:
    token = credentials.credentials
    
    # Bypass for development
    if token == "mock_dev_token":
        email = "dev_guest@example.com"
        user = await UserService.get_user_by_email(db, email)
        if not user:
             # In case guest user doesn't exist yet, we'll hit this, 
             # but auth/token should have created it.
             raise HTTPException(status_code=404, detail="Guest user does not exist")
        return UserAccountBase.model_validate(user)

    try:
        payload = jwt.decode(
            token,
            settings.SECRET_KEY,
            algorithms=[settings.ALGORITHM]
        )
    except (InvalidTokenError, ValidationError):
        raise HTTPException(status_code=401, detail="Could not validate credentials")

    email = payload.get("email")
    if not email:
        raise HTTPException(status_code=401, detail="Token missing email")

    user = await UserService.get_user_by_email(db, email)
    if not user:
        raise HTTPException(status_code=404, detail="User does not exist")

    return UserAccountBase.model_validate(user)


# Dependency to verify external service token
def verify_external_service(
    credentials: HTTPAuthorizationCredentials = Security(security),
) -> bool:
    if credentials.credentials != settings.EXTERNAL_SERVICE_SECRET:
        raise HTTPException(status_code=403, detail="Invalid external service token")
    return True


# -------------------------
# Annotated dependencies for FastAPI endpoints
# -------------------------
ExternalServiceVerified = Annotated[bool, Depends(verify_external_service)]
CurrentUser = Annotated[UserAccountBase, Depends(get_current_user)]
