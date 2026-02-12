from datetime import datetime, timedelta, timezone
from ..config import get_settings
import jwt
from passlib.context import CryptContext

settings = get_settings()


pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def create_access_token(username: str,  email:str, expires_delta: timedelta) -> str:
    expire = datetime.now(timezone.utc) + expires_delta
    to_encode = {"exp": expire, "username": username, "email": email  }
    encoded_jwt = jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)
    return encoded_jwt

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)