from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.core.database import get_db
from app.modules.basicinfo.schemas import FestivalSlideRead, ContactMessageCreate, ContactMessageRead
from app.modules.basicinfo.services import BasicInfoService

router = APIRouter(prefix="/info", tags=["Basic Info & Marketing"])

@router.get("/banners", response_model=List[FestivalSlideRead])
async def get_festival_banners(
    db: AsyncSession = Depends(get_db),
):
    """Get active promotional festival banners & hero slides."""
    return await BasicInfoService.get_active_slides(db)

@router.post("/contact", response_model=ContactMessageRead, status_code=status.HTTP_201_CREATED)
async def submit_contact_form(
    data: ContactMessageCreate,
    db: AsyncSession = Depends(get_db),
):
    """Submit a customer contact / enquiry message."""
    return await BasicInfoService.create_contact_message(db, data)
