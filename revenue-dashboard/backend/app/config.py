from typing import Optional
from pydantic_settings import BaseSettings, SettingsConfigDict
from functools import lru_cache
from pathlib import Path

# Get the directory containing the app
BASE_DIR = Path(__file__).resolve().parent


class Settings(BaseSettings):
    # Pydantic Settings automatically reads from environment variables
    # and .env file specified in model_config

    DB_HOSTNAME: str
    DB_USER: str
    DB_PASSWORD: str
    DB_PORT: str
    DBNAME: str
    SECRET_KEY: str
    ALGORITHM: str
    TOKEN_EXPIRY_TIME: int = 30
    # 60 seconds into 60 minutes into 24 hours
    COOKIE_EXPIRE_TIME: int = 60 * 60 * 24
    ADMIN_KEY: str
    SUPER_USER: str
    POOL_SIZE: int = 5
    MAX_OVERFLOW: int = 10
    POOL_TIMEOUT: int = 30
    POOL_RECYCLE: int = 1800
    ACCESS_TOKEN_EXPIRE_MINUTES: int
    KEYCLOAK_SERVER_URL: Optional[str] = None
    KEYCLOAK_REALM: str
    KEYCLOAK_CLIENT_ID: str
    KEYCLOAK_CLIENT_SECRET: str
    ENCRYPTION_KEY: str
    FRONTEND_CORS_URL: str
    SKIP_DB_INIT: bool = False  # Set to True to skip database initialization on startup

    model_config = SettingsConfigDict(
        env_file=str(BASE_DIR.parent / '.env'),
        env_file_encoding='utf-8',
        case_sensitive=True,
        extra='ignore'  # Ignore extra fields in .env that aren't defined in Settings
    )

@lru_cache()
def get_settings():
    return Settings()
