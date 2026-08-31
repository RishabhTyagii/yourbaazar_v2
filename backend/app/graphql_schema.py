import strawberry
from app.modules.accounts.graphql import AccountQuery, AccountMutation
from app.modules.products.graphql import ProductQuery
from app.modules.cart.graphql import CartQuery, CartMutation
from app.modules.wishlist.graphql import WishlistQuery, WishlistMutation
from app.modules.orders.graphql import OrderQuery, OrderMutation
from app.modules.wallet.graphql import WalletQuery
from app.modules.coupons.graphql import CouponQuery
from app.modules.reviews.graphql import ReviewQuery, ReviewMutation
from app.modules.seller.graphql import SellerQuery
from app.modules.basicinfo.graphql import BasicInfoQuery

@strawberry.type
class Query(
    AccountQuery,
    ProductQuery,
    CartQuery,
    WishlistQuery,
    OrderQuery,
    WalletQuery,
    CouponQuery,
    ReviewQuery,
    SellerQuery,
    BasicInfoQuery,
):
    pass

@strawberry.type
class Mutation(
    AccountMutation,
    CartMutation,
    WishlistMutation,
    OrderMutation,
    ReviewMutation,
):
    pass

schema = strawberry.Schema(query=Query, mutation=Mutation)
