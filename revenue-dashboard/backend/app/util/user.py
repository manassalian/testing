from fastapi import HTTPException
import logging
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi.responses import JSONResponse
from ..config import get_settings
from ..services.user_account import UserService

settings = get_settings()

logger = logging.getLogger(__name__)



async def register_sso_user(user_creds,db: AsyncSession):
    try:
        await UserService.create_user(db,user_creds)

    except Exception as e:
        logger.error(e)
        raise HTTPException(status_code=500, detail="Unable to insert data into the database")
    return JSONResponse(
        status_code=201,
        content={"status": 201, "message": "User Created"}
    )