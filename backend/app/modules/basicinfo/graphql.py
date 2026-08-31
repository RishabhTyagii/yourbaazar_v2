import strawberry
from typing import Optional, List
from strawberry.types import Info
from app.modules.basicinfo.services import BasicInfoService

@strawberry.type
class FestivalSlideGQL:
    id: int
    title: Optional[str]
    description: Optional[str]
    desktop_image: str
    mobile_image: Optional[str]
    link_url: Optional[str]
    order: int

@strawberry.type
class BasicInfoQuery:
    @strawberry.field
    async def promotional_banners(self, info: Info) -> List[FestivalSlideGQL]:
        db = info.context["db"]
        slides = await BasicInfoService.get_active_slides(db)
        return [
            FestivalSlideGQL(
                id=s.id,
                title=s.title,
                description=s.description,
                desktop_image=s.desktop_image,
                mobile_image=s.mobile_image,
                link_url=s.link_url,
                order=s.order,
            )
            for s in slides
        ]
