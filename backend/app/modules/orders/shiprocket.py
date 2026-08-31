import httpx
from typing import Optional, Dict, Any, List
import logging
from app.core.config import settings
from app.core.redis import redis_client

logger = logging.getLogger(__name__)

SHIPROCKET_API_BASE = "https://apiv2.shiprocket.in/v1/external"

class ShiprocketClient:
    def __init__(self):
        self.email = settings.SHIPROCKET_EMAIL
        self.password = settings.SHIPROCKET_PASSWORD

    async def get_token(self) -> Optional[str]:
        """Retrieve Shiprocket JWT token from Redis or authenticate."""
        if redis_client.redis:
            cached_token = await redis_client.redis.get("shiprocket_token")
            if cached_token:
                return cached_token

        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                res = await client.post(
                    f"{SHIPROCKET_API_BASE}/auth/login",
                    json={"email": self.email, "password": self.password},
                )
                if res.status_code == 200:
                    data = res.json()
                    token = data.get("token")
                    if token and redis_client.redis:
                        # Cache token for 9 days (Shiprocket token lasts 10 days)
                        await redis_client.redis.set("shiprocket_token", token, ex=86400 * 9)
                    return token
                else:
                    logger.error(f"Shiprocket auth failed: {res.text}")
        except Exception as e:
            logger.error(f"Shiprocket connection error: {e}")
        return None

    async def create_adhoc_order(self, order_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Create an adhoc order in Shiprocket for automated dispatch."""
        token = await self.get_token()
        if not token:
            return None

        headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
        try:
            async with httpx.AsyncClient(timeout=15.0) as client:
                res = await client.post(
                    f"{SHIPROCKET_API_BASE}/orders/create/adhoc",
                    headers=headers,
                    json=order_data,
                )
                if res.status_code in [200, 201]:
                    return res.json()
                logger.error(f"Shiprocket create order error: {res.text}")
        except Exception as e:
            logger.error(f"Shiprocket API exception: {e}")
        return None

    async def track_awb(self, awb_code: str) -> Optional[Dict[str, Any]]:
        """Fetch live tracking updates for an AWB."""
        token = await self.get_token()
        if not token:
            return None

        headers = {"Authorization": f"Bearer {token}"}
        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                res = await client.get(
                    f"{SHIPROCKET_API_BASE}/courier/track/awb/{awb_code}",
                    headers=headers,
                )
                if res.status_code == 200:
                    return res.json()
        except Exception as e:
            logger.error(f"Shiprocket tracking error: {e}")
        return None

shiprocket_client = ShiprocketClient()
