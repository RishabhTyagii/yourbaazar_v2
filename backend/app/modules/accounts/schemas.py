from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import Optional, List
from datetime import datetime

# --- Customer Authentication Schemas ---

class CustomerRegister(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=6, description="Password must be at least 6 characters")
    first_name: Optional[str] = ""
    last_name: Optional[str] = ""
    phone_number: Optional[str] = None

class OTPVerify(BaseModel):
    email: EmailStr
    otp: str = Field(..., min_length=4, max_length=6)

class OTPResend(BaseModel):
    email: EmailStr

class CustomerLogin(BaseModel):
    email: EmailStr
    password: str

class PasswordResetRequest(BaseModel):
    email: EmailStr

class PasswordResetConfirm(BaseModel):
    email: EmailStr
    otp: str
    new_password: str = Field(..., min_length=6)

class TokenRefresh(BaseModel):
    refresh_token: str

# --- Customer Profile Schemas ---

class CustomerRead(BaseModel):
    id: int
    email: EmailStr
    username: Optional[str] = None
    first_name: Optional[str] = ""
    last_name: Optional[str] = ""
    full_name: str
    phone_number: Optional[str] = None
    is_verified: bool
    is_active: bool
    is_seller: bool
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True)

class CustomerUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    phone_number: Optional[str] = None

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: CustomerRead

# --- Address Schemas ---

class AddressBase(BaseModel):
    full_name: str
    phone_number: str
    address_line1: str
    address_line2: Optional[str] = None
    landmark: Optional[str] = None
    city: str
    state: str
    postal_code: str
    country: str = "India"
    address_type: str = "HOME"
    is_default: bool = False

class AddressCreate(AddressBase):
    pass

class AddressUpdate(BaseModel):
    full_name: Optional[str] = None
    phone_number: Optional[str] = None
    address_line1: Optional[str] = None
    address_line2: Optional[str] = None
    landmark: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    postal_code: Optional[str] = None
    country: Optional[str] = None
    address_type: Optional[str] = None
    is_default: Optional[bool] = None

class AddressRead(AddressBase):
    id: int
    customer_id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

# --- Generic API Response ---

class StandardResponse(BaseModel):
    success: bool = True
    message: str
    data: Optional[dict] = None
