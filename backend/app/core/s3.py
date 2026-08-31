import boto3
from botocore.exceptions import ClientError
from typing import Optional, Tuple
import uuid
import logging
from app.core.config import settings

logger = logging.getLogger(__name__)

class S3Service:
    def __init__(self):
        self.session = boto3.session.Session()
        self.client = self.session.client(
            "s3",
            region_name=settings.AWS_S3_REGION_NAME,
            aws_access_key_id=settings.AWS_ACCESS_KEY_ID,
            aws_secret_access_key=settings.AWS_SECRET_ACCESS_KEY,
        )
        self.bucket_name = settings.AWS_STORAGE_BUCKET_NAME

    def upload_file_bytes(
        self,
        file_bytes: bytes,
        file_name: str,
        content_type: str = "image/webp",
        folder: str = "media",
    ) -> Optional[str]:
        """Upload raw file bytes directly to AWS S3 Bucket and return CDN URL."""
        extension = file_name.split(".")[-1] if "." in file_name else "jpg"
        unique_key = f"{folder}/{uuid.uuid4().hex}.{extension}"

        try:
            self.client.put_object(
                Bucket=self.bucket_name,
                Key=unique_key,
                Body=file_bytes,
                ContentType=content_type,
            )
            # Return CDN URL or S3 URL
            if settings.AWS_S3_CUSTOM_DOMAIN:
                return f"https://{settings.AWS_S3_CUSTOM_DOMAIN}/{unique_key}"
            return f"https://{self.bucket_name}.s3.{settings.AWS_S3_REGION_NAME}.amazonaws.com/{unique_key}"
        except ClientError as e:
            logger.error(f"AWS S3 upload error: {e}")
            return None

    def generate_presigned_upload_url(
        self,
        file_name: str,
        content_type: str = "image/jpeg",
        folder: str = "uploads",
        expires_in: int = 3600,
    ) -> Optional[dict]:
        """Generate a pre-signed URL for direct high-speed client upload."""
        extension = file_name.split(".")[-1] if "." in file_name else "jpg"
        unique_key = f"{folder}/{uuid.uuid4().hex}.{extension}"

        try:
            response = self.client.generate_presigned_post(
                Bucket=self.bucket_name,
                Key=unique_key,
                Fields={"Content-Type": content_type},
                Conditions=[{"Content-Type": content_type}],
                ExpiresIn=expires_in,
            )
            cdn_url = (
                f"https://{settings.AWS_S3_CUSTOM_DOMAIN}/{unique_key}"
                if settings.AWS_S3_CUSTOM_DOMAIN
                else f"https://{self.bucket_name}.s3.{settings.AWS_S3_REGION_NAME}.amazonaws.com/{unique_key}"
            )
            return {
                "presigned_post": response,
                "file_url": cdn_url,
                "key": unique_key,
            }
        except ClientError as e:
            logger.error(f"Error generating presigned S3 url: {e}")
            return None

s3_service = S3Service()
