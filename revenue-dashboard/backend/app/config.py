from typing import Optional
from pydantic_settings import BaseSettings
from functools import lru_cache
import os
from pathlib import Path
from dotenv import load_dotenv

# Get the directory containing the app
BASE_DIR = Path(__file__).resolve().parent
# Load environment variables from .env file in the root directory (parent of app/)
load_dotenv(BASE_DIR.parent / '.env')


class Settings(BaseSettings):

    DB_HOSTNAME: str = os.getenv("DB_HOSTNAME")
    DB_USER: str = os.getenv("DB_USER")
    DB_PASSWORD: str = os.getenv("DB_PASSWORD")
    DB_PORT: str = os.getenv("DB_PORT")
    DBNAME: str = os.getenv("DBNAME")
    SECRET_KEY: str = os.getenv("SECRET_KEY")
    ALGORITHM: str = os.getenv("ALGORITHM")
    TOKEN_EXPIRY_TIME: int = 30
    # 60 seconds into 60 minutes into 24 hours
    COOKIE_EXPIRE_TIME: int = 60 * 60 * 24
    ADMIN_KEY: str = os.getenv("ADMIN_KEY")
    SUPER_USER: str = os.getenv("SUPER_USER")
    POOL_SIZE: int = 5
    MAX_OVERFLOW: int = 10
    POOL_TIMEOUT: int = 30
    POOL_RECYCLE: int = 1800
    ACCESS_TOKEN_EXPIRE_MINUTES: int = os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES")
    KEYCLOAK_SERVER_URL: Optional[str] = os.getenv("KEYCLOAK_SERVER_URL")
    KEYCLOAK_REALM: str = os.getenv("KEYCLOAK_REALM")
    KEYCLOAK_CLIENT_ID: str = os.getenv("KEYCLOAK_CLIENT_ID")
    KEYCLOAK_CLIENT_SECRET: str = os.getenv("KEYCLOAK_CLIENT_SECRET")
    ENCRYPTION_KEY: str = os.getenv("ENCRYPTION_KEY")
    FRONTEND_CORS_URL:str=os.getenv("FRONTEND_CORS_URL")

@lru_cache()
def get_settings():
    return Settings()
