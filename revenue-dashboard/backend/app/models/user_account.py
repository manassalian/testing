from sqlalchemy import Column, String, Boolean, text,DateTime
from sqlalchemy.dialects.postgresql import UUID
from ..db.session import Base
from sqlalchemy.sql import func


class UserAccount(Base):
    __tablename__ = "user_account"
    __table_args__ = {"schema": "user_info"}

    user_id = Column(UUID(as_uuid=True), primary_key=True)
    email = Column(String, unique=True, nullable=False)
    secret_key = Column(String, nullable=False)
    role = Column(String, nullable=False)
    can_access_all = Column(Boolean, server_default=text("FALSE"), nullable=False)
    is_active = Column(Boolean, server_default=text("TRUE"), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now())