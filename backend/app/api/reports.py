from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_admin_user
from app.core.database import get_db
from app.models.inventory import User
from app.services.item_service import ItemService

router = APIRouter(prefix="/reports", tags=["Reports"])


@router.get("/profit")
async def profit_report(
    db: AsyncSession = Depends(get_db),  # noqa: B008
    _: User = Depends(get_current_admin_user),  # noqa: B008
):
    return await ItemService(db).profit_report()
