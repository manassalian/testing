import logging
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, update, delete
from typing import Optional
from uuid import UUID
import uuid
from ..models.user_account import UserAccount
from ..models.silver_layer import UserBUMapping
from ..schemas.user_account import UserAccountCreate, UserAccountUpdate, UserAccountBase,UserBUMappingBase
from ..core.security import get_password_hash


class UserRepository:

    @classmethod
    async def create_user(cls, db: AsyncSession, user: UserAccountCreate) -> Optional[UserAccountBase]:
        """
        Create a new user account with hashed secret_key
        """
        try:
            hashed_key = get_password_hash(user.secret_key)

            new_user = UserAccount(
                user_id=str(uuid.uuid4()),  # generate UUID
                secret_key=hashed_key,  # store hashed secret_key
                **{k: v for k, v in user.model_dump().items() if k != "secret_key"}  # exclude plain secret_key
            )

            db.add(new_user)
            await db.commit()
            await db.refresh(new_user)
            return new_user
        except Exception as e:
            logging.error(f"Failed to create user {user.email}: {e}")
            await db.rollback()
            return None

    @classmethod
    async def get_user_by_email(cls, db: AsyncSession, email: str) -> Optional[UserAccountBase]:
        """
        Fetch a user by email
        """
        try:
            query = select(UserAccount).where(UserAccount.email == email)
            result = await db.execute(query)
            return result.scalars().first()
        except Exception as e:
            logging.error(f"Failed to fetch user {email}: {e}")
            return None

    @classmethod
    async def get_user_by_credential(cls, db: AsyncSession, email: str, secret_key: str) -> Optional[UserAccountBase]:
        """
        Fetch a user by email and secret_key (for authentication)
        """
        try:
            query = select(UserAccount).where(
                UserAccount.email == email,
                UserAccount.secret_key == secret_key
            )
            result = await db.execute(query)
            return result.scalars().first()
        except Exception as e:
            logging.error(f"Failed to fetch user by credentials {email}: {e}")
            return None

    @classmethod
    async def update_user(cls, db: AsyncSession, user_id: UUID, updates: UserAccountUpdate) -> Optional[UserAccountBase]:
        """
        Update a user by user_id
        """
        try:
            query = select(UserAccount).where(UserAccount.user_id == user_id)
            result = await db.execute(query)
            user_obj = result.scalars().first()
            if not user_obj:
                return None

            for key, value in updates.model_dump(exclude_unset=True).items():
                setattr(user_obj, key, value)

            await db.commit()
            await db.refresh(user_obj)
            return user_obj
        except Exception as e:
            logging.error(f"Failed to update user {user_id}: {e}")
            await db.rollback()
            return None


    @classmethod
    async def delete_user(cls, db: AsyncSession, user_id: UUID) -> bool:
        """
        Delete a user by user_id
        """
        try:
            query = delete(UserAccount).where(UserAccount.user_id == user_id)
            await db.execute(query)
            await db.commit()
            return True
        except Exception as e:
            logging.error(f"Failed to delete user {user_id}: {e}")
            await db.rollback()
            return False

    @classmethod
    async def get_bu_by_user_email(cls, db: AsyncSession, user_email: str) -> Optional[UserBUMapping]:
        """
        Fetch the BU mapping for a user by their email
        """
        try:
            query = select(UserBUMapping).where(UserBUMapping.user_email == user_email)
            result = await db.execute(query)
            return result.scalars().first()
        except Exception as e:
            logging.error(f"Failed to fetch BU mapping for user {user_email}: {e}")
            return None
