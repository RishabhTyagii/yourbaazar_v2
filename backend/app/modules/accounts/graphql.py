import strawberry
from typing import Optional, List
from strawberry.types import Info
from app.modules.accounts.services import AccountsService
from app.modules.accounts.schemas import CustomerRegister, CustomerLogin
from app.modules.accounts.models import Customer as CustomerModel

@strawberry.type
class CustomerType:
    id: int
    email: str
    username: Optional[str]
    first_name: Optional[str]
    last_name: Optional[str]
    full_name: str
    phone_number: Optional[str]
    is_verified: bool
    is_active: bool
    is_seller: bool

@strawberry.type
class AuthPayload:
    access_token: str
    refresh_token: str
    token_type: str
    user: CustomerType

@strawberry.type
class MessagePayload:
    success: bool
    message: str

@strawberry.type
class AccountQuery:
    @strawberry.field
    async def me(self, info: Info) -> Optional[CustomerType]:
        # Context contains current user if authenticated
        current_user: Optional[CustomerModel] = info.context.get("current_user")
        if not current_user:
            return None
        return CustomerType(
            id=current_user.id,
            email=current_user.email,
            username=current_user.username,
            first_name=current_user.first_name,
            last_name=current_user.last_name,
            full_name=current_user.full_name,
            phone_number=current_user.phone_number,
            is_verified=current_user.is_verified,
            is_active=current_user.is_active,
            is_seller=current_user.is_seller,
        )

@strawberry.type
class AccountMutation:
    @strawberry.mutation
    async def register(
        self,
        info: Info,
        email: str,
        password: str,
        first_name: Optional[str] = "",
        last_name: Optional[str] = "",
        phone_number: Optional[str] = None,
    ) -> MessagePayload:
        db = info.context["db"]
        data = CustomerRegister(
            email=email,
            password=password,
            first_name=first_name,
            last_name=last_name,
            phone_number=phone_number,
        )
        customer, _ = await AccountsService.register_customer(db, data)
        return MessagePayload(
            success=True,
            message=f"OTP sent to {customer.email}"
        )

    @strawberry.mutation
    async def verify_otp(self, info: Info, email: str, otp: str) -> AuthPayload:
        db = info.context["db"]
        result = await AccountsService.verify_otp(db, email, otp)
        user = result["user"]
        return AuthPayload(
            access_token=result["access_token"],
            refresh_token=result["refresh_token"],
            token_type=result["token_type"],
            user=CustomerType(
                id=user.id,
                email=user.email,
                username=user.username,
                first_name=user.first_name,
                last_name=user.last_name,
                full_name=user.full_name,
                phone_number=user.phone_number,
                is_verified=user.is_verified,
                is_active=user.is_active,
                is_seller=user.is_seller,
            )
        )

    @strawberry.mutation
    async def login(self, info: Info, email: str, password: str) -> AuthPayload:
        db = info.context["db"]
        data = CustomerLogin(email=email, password=password)
        result = await AccountsService.authenticate_customer(db, data)
        user = result["user"]
        return AuthPayload(
            access_token=result["access_token"],
            refresh_token=result["refresh_token"],
            token_type=result["token_type"],
            user=CustomerType(
                id=user.id,
                email=user.email,
                username=user.username,
                first_name=user.first_name,
                last_name=user.last_name,
                full_name=user.full_name,
                phone_number=user.phone_number,
                is_verified=user.is_verified,
                is_active=user.is_active,
                is_seller=user.is_seller,
            )
        )
