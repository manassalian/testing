from pydantic import BaseModel, ConfigDict
from typing import Optional
from uuid import UUID
from datetime import datetime

class UserAccountBase(BaseModel):
    user_id: UUID
    email: str
    secret_key:str
    role: str
    can_access_all: bool = False
    is_active: bool = True
    created_at: Optional[datetime]
    updated_at: Optional[datetime]

    model_config = ConfigDict(from_attributes=True)


class UserAccountCreate(BaseModel):
    email: str
    secret_key: str
    role: str
    can_access_all: Optional[bool] = False
    is_active: Optional[bool] = True

    model_config = ConfigDict(from_attributes=True)


class UserAccountUpdate(BaseModel):
    email: Optional[str] = None
    secret_key: Optional[str] = None
    role: Optional[str] = None
    can_access_all: Optional[bool] = None
    is_active: Optional[bool] = None

    model_config = ConfigDict(from_attributes=True)

class UserBUMappingBase(BaseModel):
    id: int
    user_email: str
    first_name: str
    last_name: str
    div_id: str
    div_name: Optional[str]
    bu_id: str
    bu_name: Optional[str]

    model_config = ConfigDict(from_attributes=True)

class Login(BaseModel):
    username: str
    secret_key: str

class Token(BaseModel):
    access_token: str
    bu_id: Optional[str] = None
    bu_name: Optional[str] = None
    div_id: Optional[str] = None
    div_name: Optional[str] = None
    token_type: str = "bearer"
