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
router = APIRouter(prefix="/auth", tags=["Auth"])


@router.post("/token")
async def login(session: AsyncSession = Depends(get_db), client_user=Depends(TokenService.authenticate_client)):
    """
    Authenticate a user via Keycloak SSO and issue access tokens.

    This endpoint validates the user's SSO credentials provided by the
    authentication middleware (e.g., Keycloak). If the user does not exist
    in the local database, it automatically registers the user and assigns
    default attributes. Upon successful authentication, a JWT access token
    is generated and returned along with Business Unit (BU) and Division
    information.

    Security
    --------
    - Relies on Keycloak SSO token authentication.
    - Requires a valid client token provided via `TokenService.authenticate_client`.

    Returns
    -------
    JSONResponse
        access_token : str
            JWT access token to be used for subsequent requests.
        token_type : str
            Type of the token, typically "bearer".
        bu_id : str
            Business Unit identifier associated with the user.
        bu_name : str
            Business Unit name.
        div_id : str
            Division identifier associated with the user.
        div_name : str
            Division name.

    Error Responses
    ---------------
    401 Unauthorized
        Returned when the authentication token is invalid or missing.

    404 Not Found
        Returned when a BU mapping is not found for the user.

    500 Internal Server Error
        Returned if automatic user registration fails or any internal error occurs.

    Notes
    -----
    - Automatically registers users who are authenticated via Keycloak but do not exist locally.
    - Generates a hashed secret_key for newly registered users.
    - Access token expiry is controlled via `settings.ACCESS_TOKEN_EXPIRE_MINUTES`.
    - Includes BU and Division info for role-based access and filtering.
    - Suitable for integrating SSO authentication with your FastAPI backend.
    """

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
            # Fallback for development guest user
            if email == "dev_guest@example.com":
                from ....repositories.dim_bu import DimBURepository
                all_bus = await DimBURepository.get_all_bus(db=session)
                if all_bus:
                    first_bu = all_bus[0]
                    
                    # Create a mock mapping object that matches the expected interface
                    class MockBUMapping:
                        def __init__(self, bu):
                            self.bu_id = bu.bu_id
                            self.bu_name = bu.bu_name
                            self.div_id = bu.div_id
                            # Try to get division name if available, otherwise use a placeholder
                            self.div_name = "Overall Division"
                    
                    bu_mapping = MockBUMapping(first_bu)
                    logger.info(f"Using fallback BU mapping for guest: {bu_mapping.bu_name}")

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
    except HTTPException as e:
        raise e
    except Exception:
        logger.exception("Failed to authenticate user", exc_info=True)
        raise HTTPException(
            status_code=401, detail="Invalid authentication token")
