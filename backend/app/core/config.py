from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import EmailStr
from typing import List, Optional
import os

class Settings(BaseSettings):
    PROJECT_NAME: str = "YourBaazar API"
    VERSION: str = "2.0.0"
    API_V1_STR: str = "/api/v1"
    
    # Environment
    ENVIRONMENT: str = "development"
    DEBUG: bool = True
    
    # CORS
    CORS_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://yourbaazar.com",
        "https://www.yourbaazar.com",
        "https://yourbaazarseller.shop",
    ]
    
    # Database Settings (MySQL by default; or SQLite for quick local test)
    USE_SQLITE_FOR_LOCAL_DEV: bool = False
    MYSQL_USER: str = "root"
    MYSQL_PASSWORD: str = "password"
    MYSQL_HOST: str = "localhost"
    MYSQL_PORT: int = 3306
    MYSQL_DB: str = "yourbaazar_v2"
    CUSTOM_DATABASE_URL: Optional[str] = None
    
    @property
    def ASYNC_DATABASE_URL(self) -> str:
        if self.CUSTOM_DATABASE_URL:
            return self.CUSTOM_DATABASE_URL
        if self.USE_SQLITE_FOR_LOCAL_DEV:
            return "sqlite+aiosqlite:///./yourbaazar_v2.db"
        return f"mysql+asyncmy://{self.MYSQL_USER}:{self.MYSQL_PASSWORD}@{self.MYSQL_HOST}:{self.MYSQL_PORT}/{self.MYSQL_DB}?charset=utf8mb4"

    # Redis Settings
    REDIS_HOST: str = "localhost"
    REDIS_PORT: int = 6379
    REDIS_PASSWORD: Optional[str] = None
    REDIS_DB: int = 0
    
    @property
    def REDIS_URL(self) -> str:
        if self.REDIS_PASSWORD:
            return f"redis://:{self.REDIS_PASSWORD}@{self.REDIS_HOST}:{self.REDIS_PORT}/{self.REDIS_DB}"
        return f"redis://{self.REDIS_HOST}:{self.REDIS_PORT}/{self.REDIS_DB}"

    # JWT Security Settings
    SECRET_KEY: str = "your-super-secret-jwt-key-change-in-production-yourbaazar2026"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 1 day
    REFRESH_TOKEN_EXPIRE_DAYS: int = 30         # 30 days
    
    # OTP Settings
    OTP_EXPIRE_SECONDS: int = 600      # 10 minutes
    OTP_COOLDOWN_SECONDS: int = 60     # 1 minute resend cooldown
    
    # Email / SMTP Settings
    SMTP_HOST: str = "smtp.gmail.com"
    SMTP_PORT: int = 587
    SMTP_TLS: bool = True
    SMTP_USER: str = os.getenv("SMTP_USER", "")
    SMTP_PASSWORD: str = os.getenv("SMTP_PASSWORD", "")
    EMAILS_FROM_NAME: str = "YourBaazar"
    EMAILS_FROM_EMAIL: EmailStr = "noreply@yourbaazar.com"
    
    # Razorpay Payment Gateway
    RAZORPAY_KEY_ID: str = os.getenv("RAZORPAY_KEY_ID", "")
    RAZORPAY_KEY_SECRET: str = os.getenv("RAZORPAY_KEY_SECRET", "")

    # AWS S3 Storage
    AWS_ACCESS_KEY_ID: str = os.getenv("AWS_ACCESS_KEY_ID", "")
    AWS_SECRET_ACCESS_KEY: str = os.getenv("AWS_SECRET_ACCESS_KEY", "")
    AWS_STORAGE_BUCKET_NAME: str = "yourbaazar-bucket"
    AWS_S3_REGION_NAME: str = "ap-south-1"
    AWS_S3_CUSTOM_DOMAIN: str = "cdn.yourbaazar.com"

    # Shiprocket Logistics Integration
    SHIPROCKET_EMAIL: str = os.getenv("SHIPROCKET_EMAIL", "")
    SHIPROCKET_PASSWORD: str = os.getenv("SHIPROCKET_PASSWORD", "")
    SHIPROCKET_PICKUP_LOCATION: str = "warehouse"
    SHIPROCKET_PICKUP_PIN: str = "201204"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore"
    )

settings = Settings()
