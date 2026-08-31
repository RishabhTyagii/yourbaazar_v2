import random
import logging
from typing import Optional, Tuple
from email.message import EmailMessage
import aiosmtplib
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, update
from fastapi import HTTPException, status

from app.core.config import settings
from app.core.redis import redis_client
from app.core.security import get_password_hash, verify_password, create_access_token, create_refresh_token
from app.modules.accounts.models import Customer, CustomerAddress
from app.modules.accounts.schemas import CustomerRegister, CustomerLogin, AddressCreate, AddressUpdate

logger = logging.getLogger(__name__)

def generate_otp() -> str:
    """Generate a secure 6-digit OTP."""
    return f"{random.randint(100000, 999999)}"

async def send_otp_email(email: str, otp: str, purpose: str = "verification"):
    """Send beautiful branded HTML OTP email asynchronously."""
    subject = f"YourBaazar - OTP for {purpose.capitalize()}"
    
    html_content = f"""
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>YourBaazar OTP Verification</title>
      <style>
        body {{
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          background-color: #f8fafc;
          margin: 0;
          padding: 20px;
        }}
        .card {{
          max-width: 520px;
          margin: 0 auto;
          background: #ffffff;
          border-radius: 16px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.05);
          overflow: hidden;
          border: 1px solid #e2e8f0;
        }}
        .header {{
          background: linear-gradient(135deg, #0ea5e9, #2563eb);
          color: white;
          text-align: center;
          padding: 32px 24px;
        }}
        .header h1 {{
          margin: 0;
          font-size: 26px;
          font-weight: 700;
          letter-spacing: -0.5px;
        }}
        .body {{
          padding: 32px 24px;
          text-align: center;
          color: #334155;
        }}
        .otp-badge {{
          display: inline-block;
          font-size: 32px;
          font-weight: 800;
          letter-spacing: 8px;
          color: #2563eb;
          background: #eff6ff;
          padding: 14px 28px;
          border-radius: 12px;
          border: 2px dashed #93c5fd;
          margin: 24px 0;
        }}
        .footer {{
          background: #f1f5f9;
          padding: 16px;
          text-align: center;
          font-size: 12px;
          color: #64748b;
        }}
      </style>
    </head>
    <body>
      <div class="card">
        <div class="header">
          <h1>YourBaazar</h1>
        </div>
        <div class="body">
          <p style="font-size: 16px; margin: 0 0 12px;">Hello,</p>
          <p style="font-size: 15px; color: #64748b; margin: 0;">
            Use the verification code below for your account <strong>{purpose}</strong>.
          </p>
          <div class="otp-badge">{otp}</div>
          <p style="font-size: 13px; color: #94a3b8; margin: 0;">
            This code expires in 10 minutes. Please do not share this code with anyone.
          </p>
        </div>
        <div class="footer">
          &copy; 2026 YourBaazar. All rights reserved.
        </div>
      </div>
    </body>
    </html>
    """

    if not settings.SMTP_PASSWORD:
        logger.info(f"[DEV MODE] OTP for {email} ({purpose}) is: {otp}")
        return

    msg = EmailMessage()
    msg["From"] = f"{settings.EMAILS_FROM_NAME} <{settings.EMAILS_FROM_EMAIL}>"
    msg["To"] = email
    msg["Subject"] = subject
    msg.set_content(f"Your OTP for YourBaazar {purpose} is: {otp}. Valid for 10 minutes.")
    msg.add_alternative(html_content, subtype="html")

    try:
        await aiosmtplib.send(
            msg,
            hostname=settings.SMTP_HOST,
            port=settings.SMTP_PORT,
            start_tls=settings.SMTP_TLS,
            username=settings.SMTP_USER,
            password=settings.SMTP_PASSWORD,
        )
        logger.info(f"OTP email sent to {email}")
    except Exception as e:
        logger.error(f"Failed to send email to {email}: {e}")

class AccountsService:
    @staticmethod
    async def register_customer(db: AsyncSession, data: CustomerRegister) -> Tuple[Customer, str]:
        # Check if customer exists
        result = await db.execute(select(Customer).where(Customer.email == data.email))
        existing_customer = result.scalar_one_or_none()

        if existing_customer and existing_customer.is_verified:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="An account with this email already exists and is verified."
            )

        # In-memory or Redis cooldown check
        if await redis_client.is_otp_in_cooldown(data.email):
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail="Please wait 60 seconds before requesting a new OTP."
            )

        if not existing_customer:
            new_customer = Customer(
                email=data.email,
                username=data.email.split("@")[0],
                first_name=data.first_name or "",
                last_name=data.last_name or "",
                phone_number=data.phone_number,
                hashed_password=get_password_hash(data.password),
                is_verified=False,
            )
            db.add(new_customer)
            await db.commit()
            await db.refresh(new_customer)
            customer = new_customer
        else:
            # Update password if re-registering unverified
            existing_customer.hashed_password = get_password_hash(data.password)
            if data.first_name:
                existing_customer.first_name = data.first_name
            if data.last_name:
                existing_customer.last_name = data.last_name
            if data.phone_number:
                existing_customer.phone_number = data.phone_number
            await db.commit()
            await db.refresh(existing_customer)
            customer = existing_customer

        otp = generate_otp()
        await redis_client.set_otp(data.email, otp)
        await send_otp_email(data.email, otp, purpose="registration")

        return customer, otp

    @staticmethod
    async def verify_otp(db: AsyncSession, email: str, otp: str) -> dict:
        stored_otp = await redis_client.get_otp(email)
        if not stored_otp:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="OTP has expired or was not requested. Please request a new one."
            )

        if stored_otp != otp:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid OTP. Please enter the correct code."
            )

        # Mark customer verified
        result = await db.execute(select(Customer).where(Customer.email == email))
        customer = result.scalar_one_or_none()
        if not customer:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Customer not found.")

        customer.is_verified = True
        await db.commit()
        await db.refresh(customer)
        await redis_client.delete_otp(email)

        token_payload = {"sub": str(customer.id), "email": customer.email}
        access_token = create_access_token(token_payload)
        refresh_token = create_refresh_token(token_payload)

        return {
            "access_token": access_token,
            "refresh_token": refresh_token,
            "token_type": "bearer",
            "user": customer,
        }

    @staticmethod
    async def resend_otp(db: AsyncSession, email: str) -> str:
        result = await db.execute(select(Customer).where(Customer.email == email))
        customer = result.scalar_one_or_none()
        if not customer:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Account not found with this email.")

        if await redis_client.is_otp_in_cooldown(email):
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail="Please wait 60 seconds before requesting a new OTP."
            )

        otp = generate_otp()
        await redis_client.set_otp(email, otp)
        await send_otp_email(email, otp, purpose="verification")
        return otp

    @staticmethod
    async def authenticate_customer(db: AsyncSession, data: CustomerLogin) -> dict:
        result = await db.execute(select(Customer).where(Customer.email == data.email))
        customer = result.scalar_one_or_none()

        if not customer or not verify_password(data.password, customer.hashed_password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password."
            )

        if not customer.is_active:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="This account has been deactivated. Please contact support."
            )

        if not customer.is_verified:
            # Resend OTP automatically and inform
            otp = generate_otp()
            await redis_client.set_otp(customer.email, otp)
            await send_otp_email(customer.email, otp, purpose="verification")
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Account is not verified. A new OTP has been sent to your email."
            )

        token_payload = {"sub": str(customer.id), "email": customer.email}
        access_token = create_access_token(token_payload)
        refresh_token = create_refresh_token(token_payload)

        return {
            "access_token": access_token,
            "refresh_token": refresh_token,
            "token_type": "bearer",
            "user": customer,
        }

    # --- Address Operations ---
    @staticmethod
    async def get_customer_addresses(db: AsyncSession, customer_id: int):
        result = await db.execute(
            select(CustomerAddress).where(CustomerAddress.customer_id == customer_id).order_by(CustomerAddress.is_default.desc(), CustomerAddress.id.desc())
        )
        return result.scalars().all()

    @staticmethod
    async def add_customer_address(db: AsyncSession, customer_id: int, address_data: AddressCreate) -> CustomerAddress:
        if address_data.is_default:
            # Reset existing default
            await db.execute(
                update(CustomerAddress).where(CustomerAddress.customer_id == customer_id).values(is_default=False)
            )
        
        new_address = CustomerAddress(
            customer_id=customer_id,
            **address_data.model_dump()
        )
        db.add(new_address)
        await db.commit()
        await db.refresh(new_address)
        return new_address
