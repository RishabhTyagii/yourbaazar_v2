from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException, status
from typing import Optional
from io import BytesIO
from PIL import Image

from app.core.s3 import s3_service
from app.modules.accounts.dependencies import get_current_user
from app.modules.accounts.models import Customer

router = APIRouter(prefix="/media", tags=["Media & AWS S3 Uploads"])

@router.post("/upload", status_code=status.HTTP_201_CREATED)
async def upload_image(
    file: UploadFile = File(...),
    folder: str = Form("products"),
    convert_webp: bool = Form(True),
    current_user: Customer = Depends(get_current_user),
):
    """Upload image to AWS S3 (with automatic WebP compression & CDN URL generation)."""
    if not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only image files are supported.",
        )

    file_bytes = await file.read()

    # Convert to WebP for maximum compression & speed
    if convert_webp:
        try:
            img = Image.open(BytesIO(file_bytes)).convert("RGB")
            output_io = BytesIO()
            img.save(output_io, format="WEBP", quality=80)
            file_bytes = output_io.getvalue()
            file_name = f"{file.filename.split('.')[0]}.webp"
            content_type = "image/webp"
        except Exception as e:
            file_name = file.filename
            content_type = file.content_type
    else:
        file_name = file.filename
        content_type = file.content_type

    url = s3_service.upload_file_bytes(
        file_bytes=file_bytes,
        file_name=file_name,
        content_type=content_type,
        folder=folder,
    )

    if not url:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to upload image to AWS S3.",
        )

    return {
        "success": True,
        "url": url,
        "filename": file_name,
    }

@router.get("/presigned-url")
async def get_presigned_url(
    file_name: str,
    content_type: str = "image/jpeg",
    folder: str = "uploads",
    current_user: Customer = Depends(get_current_user),
):
    """Generate pre-signed S3 POST URL for direct client-side upload."""
    res = s3_service.generate_presigned_upload_url(
        file_name=file_name,
        content_type=content_type,
        folder=folder,
    )
    if not res:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to generate presigned S3 URL.",
        )
    return res
