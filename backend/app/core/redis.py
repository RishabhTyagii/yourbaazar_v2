import redis.asyncio as aioredis
from typing import Optional
from app.core.config import settings
import logging

logger = logging.getLogger(__name__)

class RedisClient:
    def __init__(self):
        self.redis: Optional[aioredis.Redis] = None

    async def connect(self):
        try:
            self.redis = aioredis.from_url(
                settings.REDIS_URL,
                encoding="utf-8",
                decode_responses=True,
                socket_timeout=5,
            )
            await self.redis.ping()
            logger.info("Connected to Redis successfully.")
        except Exception as e:
            logger.warning(f"Redis connection failed ({e}). Running in fallback mode.")
            self.redis = None

    async def close(self):
        if self.redis:
            await self.redis.close()

    # OTP Operations
    async def set_otp(self, email: str, otp: str, expire_seconds: int = settings.OTP_EXPIRE_SECONDS) -> bool:
        if not self.redis:
            return False
        key = f"otp:{email.lower()}"
        cooldown_key = f"otp_cooldown:{email.lower()}"
        pipe = self.redis.pipeline()
        pipe.set(key, otp, ex=expire_seconds)
        pipe.set(cooldown_key, "1", ex=settings.OTP_COOLDOWN_SECONDS)
        await pipe.execute()
        return True

    async def get_otp(self, email: str) -> Optional[str]:
        if not self.redis:
            return None
        key = f"otp:{email.lower()}"
        return await self.redis.get(key)

    async def delete_otp(self, email: str):
        if not self.redis:
            return
        key = f"otp:{email.lower()}"
        await self.redis.delete(key)

    async def is_otp_in_cooldown(self, email: str) -> bool:
        if not self.redis:
            return False
        cooldown_key = f"otp_cooldown:{email.lower()}"
        return bool(await self.redis.exists(cooldown_key))

    # Token Blacklist (for instant logout / revoke)
    async def blacklist_token(self, token_jti: str, expire_seconds: int = 86400):
        if not self.redis:
            return
        key = f"blacklist:{token_jti}"
        await self.redis.set(key, "1", ex=expire_seconds)

    async def is_token_blacklisted(self, token_jti: str) -> bool:
        if not self.redis:
            return False
        key = f"blacklist:{token_jti}"
        return bool(await self.redis.exists(key))

redis_client = RedisClient()
