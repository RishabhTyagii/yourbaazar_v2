from fastapi import APIRouter, Depends, status, BackgroundTasks
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.core.database import get_db
from app.modules.accounts.schemas import (
    CustomerRegister,
    OTPVerify,
    OTPResend,
    CustomerLogin,
    TokenResponse,
    CustomerRead,
    CustomerUpdate,
    AddressCreate,
    AddressRead,
    StandardResponse,
)
from app.modules.accounts.services import AccountsService
from app.modules.accounts.dependencies import get_current_user
from app.modules.accounts.models import Customer

router = APIRouter(prefix="/accounts", tags=["Accounts & Authentication"])

@router.post("/register", response_model=StandardResponse, status_code=status.HTTP_201_CREATED)
async def register(
    data: CustomerRegister,
    db: AsyncSession = Depends(get_db),
):
    """Register a new customer and send OTP for email verification."""
    customer, otp = await AccountsService.register_customer(db, data)
    return StandardResponse(
        success=True,
        message=f"Registration initiated. Verification OTP has been sent to {customer.email}.",
        data={"email": customer.email, "is_verified": customer.is_verified}
    )

@router.post("/verify-otp", response_model=TokenResponse)
async def verify_otp(
    data: OTPVerify,
    db: AsyncSession = Depends(get_db),
):
    """Verify registration OTP and return JWT access/refresh tokens."""
    return await AccountsService.verify_otp(db, data.email, data.otp)

@router.post("/resend-otp", response_model=StandardResponse)
async def resend_otp(
    data: OTPResend,
    db: AsyncSession = Depends(get_db),
):
    """Resend a new 6-digit OTP (subject to cooldown)."""
    await AccountsService.resend_otp(db, data.email)
    return StandardResponse(
        success=True,
        message=f"A new OTP has been dispatched to {data.email}."
    )

@router.post("/login", response_model=TokenResponse)
async def login(
    data: CustomerLogin,
    db: AsyncSession = Depends(get_db),
):
    """Authenticate with email/password and obtain JWT tokens."""
    return await AccountsService.authenticate_customer(db, data)

@router.get("/me", response_model=CustomerRead)
async def get_me(
    current_user: Customer = Depends(get_current_user),
):
    """Retrieve the current logged-in customer's profile."""
    return current_user

@router.put("/me", response_model=CustomerRead)
async def update_profile(
    data: CustomerUpdate,
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Update profile information (first name, last name, phone number)."""
    if data.first_name is not None:
        current_user.first_name = data.first_name
    if data.last_name is not None:
        current_user.last_name = data.last_name
    if data.phone_number is not None:
        current_user.phone_number = data.phone_number

    await db.commit()
    await db.refresh(current_user)
    return current_user

# --- Address Endpoints ---

@router.get("/addresses", response_model=List[AddressRead])
async def list_addresses(
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """List all saved addresses for the logged-in customer."""
    return await AccountsService.get_customer_addresses(db, current_user.id)

@router.post("/addresses", response_model=AddressRead, status_code=status.HTTP_201_CREATED)
async def add_address(
    data: AddressCreate,
    current_user: Customer = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Add a new delivery address."""
    return await AccountsService.add_customer_address(db, current_user.id, data)
