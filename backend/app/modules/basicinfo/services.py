from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from app.modules.basicinfo.models import FestivalSlide, ContactMessage
from app.modules.basicinfo.schemas import ContactMessageCreate

class BasicInfoService:
    @staticmethod
    async def get_active_slides(db: AsyncSession) -> List[FestivalSlide]:
        stmt = (
            select(FestivalSlide)
            .where(FestivalSlide.is_active == True)
            .order_by(FestivalSlide.order.asc())
        )
        result = await db.execute(stmt)
        return result.scalars().all()

    @staticmethod
    async def create_contact_message(db: AsyncSession, data: ContactMessageCreate) -> ContactMessage:
        msg = ContactMessage(
            name=data.name,
            email=data.email,
            phone=data.phone,
            subject=data.subject,
            message=data.message,
        )
        db.add(msg)
        await db.commit()
        await db.refresh(msg)
        return msg
