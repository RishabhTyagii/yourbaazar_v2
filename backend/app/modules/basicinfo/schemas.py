from pydantic import BaseModel, EmailStr, ConfigDict
from typing import Optional, List
from datetime import datetime

class FestivalSlideRead(BaseModel):
    id: int
    title: Optional[str] = None
    description: Optional[str] = None
    desktop_image: str
    mobile_image: Optional[str] = None
    link_url: Optional[str] = None
    order: int
    is_active: bool

    model_config = ConfigDict(from_attributes=True)

class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    subject: str
    message: str

class ContactMessageRead(ContactMessageCreate):
    id: int
    is_resolved: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
