from fastapi import Security, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from keycloak.keycloak_openid import KeycloakOpenID
import logging
from ..config import get_settings

settings = get_settings()
logger = logging.getLogger(__name__)


class TokenService:
    security = HTTPBearer()

    @staticmethod
    async def authenticate_client(credentials: HTTPAuthorizationCredentials = Security(security)):
        try:
            token = credentials.credentials
            keycloak_openid = KeycloakOpenID(server_url=settings.KEYCLOAK_SERVER_URL,
                                             realm_name=settings.KEYCLOAK_REALM,
                                             client_id=settings.KEYCLOAK_CLIENT_ID,
                                             client_secret_key=settings.KEYCLOAK_CLIENT_SECRET)

            user = keycloak_openid.userinfo(token)
            logger.info(f"User  authenticated successfully")

            return user
        except Exception as e:
            logger.exception("Failed to authenticate client", exc_info=True)
            raise HTTPException(status_code=401, detail=str(e))
