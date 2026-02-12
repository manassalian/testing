import logging
from typing import Optional
from sqlalchemy.ext.asyncio import AsyncSession
from ..repositories.user_account import UserRepository
from ..schemas.user_account import (
    UserAccountBase,
    UserAccountCreate,
    UserAccountUpdate,
    UserBUMappingBase
)

logger = logging.getLogger(__name__)

class UserService:
    """
    Service layer for User operations using staticmethods.
    """

    @staticmethod
    async def create_user(db: AsyncSession, user: UserAccountCreate) -> Optional[UserAccountBase]:
        try:
            logger.info("Creating user with email: %s", user.email)
            return await UserRepository.create_user(db, user)
        except Exception as e:
            logger.error("Error in create_user: %s", e)
            raise e

    @staticmethod
    async def get_user_by_email(db: AsyncSession, email: str) -> Optional[UserAccountBase]:
        try:
            logger.info("Fetching user with email: %s", email)
            return await UserRepository.get_user_by_email(db, email)
        except Exception as e:
            logger.error("Error in get_user_by_email: %s", e)
            raise e

    @staticmethod
    async def get_user_by_credential(db: AsyncSession, email: str, secret_key: str) -> Optional[UserAccountBase]:
        try:
            logger.info("Fetching user by credentials for email: %s", email)
            return await UserRepository.get_user_by_credential(db, email, secret_key)
        except Exception as e:
            logger.error("Error in get_user_by_credential: %s", e)
            raise e

    @staticmethod
    async def update_user(db: AsyncSession, user_id: str, updates: UserAccountUpdate) -> Optional[UserAccountBase]:
        try:
            logger.info("Updating user with ID: %s", user_id)
            return await UserRepository.update_user(db, user_id, updates)
        except Exception as e:
            logger.error("Error in update_user: %s", e)
            raise e

    @staticmethod
    async def delete_user(db: AsyncSession, user_id: str) -> bool:
        try:
            logger.info("Deleting user with ID: %s", user_id)
            return await UserRepository.delete_user(db, user_id)
        except Exception as e:
            logger.error("Error in delete_user: %s", e)
            raise e

    @staticmethod
    async def get_bu_by_user_email(db: AsyncSession, user_email: str) -> Optional[UserBUMappingBase]:
        try:
            logger.info("Fetching BU mapping for user with email: %s", user_email)
            return await UserRepository.get_bu_by_user_email(db, user_email)
        except Exception as e:
            logger.error("Error in get_bu_by_user_email: %s", e)
            raise e
