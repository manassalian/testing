import logging
from datetime import timedelta
from typing import Any
from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.ext.asyncio import AsyncSession
from ....config import get_settings
from ....core.security import create_access_token,get_password_hash,verify_password
from ....schemas.user_account import Login, Token,UserAccountUpdate,UserAccountBase,UserBUMappingBase
from ....services.user_account import UserService
from .deps import CurrentUser, get_db


logger = logging.getLogger(__name__)
router = APIRouter(prefix="/user", tags=["User"])
settings = get_settings()

@router.post("/login")
async def login_users(
    login: Login,
    response: Response,
    db: AsyncSession = Depends(get_db)
) -> Token:
    email = login.username
    secret_key = login.secret_key
    """
    Authenticate a user and generate an access token.

    This endpoint validates user credentials and returns a JWT access token
    upon successful authentication. The token is also set as an HTTP cookie.

    Request Body
    ------------
    login : Login (required)
        User login credentials containing:
            - username (email)
            - secret_key (password)

    Returns
    -------
    Token
        access_token : str
            Generated JWT access token.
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
        Returned when credentials are invalid.

    404 Not Found
        Returned when:
            - User does not exist.
            - BU mapping is not found for the user.

    500 Internal Server Error
        Returned when an unexpected error occurs during login.

    Notes
    -----
    - Verifies hashed password before authentication.
    - Generates JWT token with configured expiry time.
    - Sets access token in HTTP cookie.
    - Requires valid BU mapping for successful login.
    """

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
async def get_user(current_user: CurrentUser) -> Any:
    """
    Retrieve the currently authenticated user's details.

    This endpoint returns information about the user extracted
    from the authentication token.

    Returns
    -------
    Any
        The authenticated user object derived from the JWT token.

    Error Responses
    ---------------
    401 Unauthorized
        Returned if the authentication token is missing or invalid.

    Notes
    -----
    - Requires a valid access token.
    - Used to verify authentication and fetch user session details.
    """

    return current_user

@router.patch("/update/{user_id}")
async def admin_update_user(
    user_id: str,
    updates: UserAccountUpdate,
    current_user: CurrentUser,
    db: AsyncSession = Depends(get_db),
) -> UserAccountBase:
    """
    Update a user account (Admin only).

    This endpoint allows an administrator to update user account
    details based on the provided user ID.

    Parameters
    ----------
    user_id : str (required)
        Unique identifier of the user to update.

    Request Body
    ------------
    updates : UserAccountUpdate (required)
        Fields to update in the user account.

    Returns
    -------
    UserAccountBase
        Updated user account details.

    Error Responses
    ---------------
    403 Forbidden
        Returned if the current user is not an admin.

    404 Not Found
        Returned if the user does not exist.

    500 Internal Server Error
        Returned when an unexpected error occurs during update.

    Notes
    -----
    - Accessible only to users with admin role.
    - Performs partial updates based on provided fields.
    - Requires valid authentication.
    """

    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized")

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
    current_user: CurrentUser,
    db: AsyncSession = Depends(get_db),
) -> UserBUMappingBase:
    """
    Retrieve Business Unit (BU) mapping for a user.

    This endpoint returns the Business Unit and Division mapping
    associated with the specified user email.

    Parameters
    ----------
    user_email : str (required)
        Email address of the user.

    Returns
    -------
    UserBUMappingBase
        Business Unit and Division mapping details including:
            - bu_id
            - bu_name
            - div_id
            - div_name

    Error Responses
    ---------------
    404 Not Found
        Returned when BU mapping is not found for the user.

    500 Internal Server Error
        Returned when an unexpected error occurs.

    Notes
    -----
    - Requires authenticated user.
    - Used to fetch BU and Division association for access control or filtering.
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








