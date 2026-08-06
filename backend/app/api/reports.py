from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.services.item_service import ItemService
from app.api.deps import get_current_user
from app.models.inventory import User

router = APIRouter(prefix="/reports", tags=["Reports"])

@router.get("/profit")
async def profit_report(db: AsyncSession = Depends(get_db),
                        _: User = Depends(get_current_user)):
    return await ItemService(db).profit_report()
