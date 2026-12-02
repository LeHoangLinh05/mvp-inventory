from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_current_user
from app.core.database import get_db
from app.models.inventory import User
from app.schemas.item import ItemCreate, ItemResponse, ItemUpdate, StockAdjust
from app.services.item_service import ItemService

router = APIRouter(prefix="/items", tags=["Items"])

@router.get("/", response_model=list[ItemResponse], response_model_exclude={"cost_price"})
async def list_items(db: AsyncSession = Depends(get_db),  # noqa: B008
                     _: User = Depends(get_current_user)):  # noqa: B008
    return await ItemService(db).list_items()

@router.post("/", response_model=ItemResponse, status_code=status.HTTP_201_CREATED)
async def create_item(item_in: ItemCreate, db: AsyncSession = Depends(get_db),  # noqa: B008
                      _: User = Depends(get_current_user)):  # noqa: B008
    return await ItemService(db).create_item(item_in)

@router.put("/{item_id}", response_model=ItemResponse)
async def update_item(item_id: int, item_in: ItemUpdate,
                      db: AsyncSession = Depends(get_db),  # noqa: B008
                      _: User = Depends(get_current_user)):  # noqa: B008
    return await ItemService(db).update_item(item_id, item_in)

@router.post("/adjust-stock", response_model=ItemResponse)
async def adjust_stock(data: StockAdjust, db: AsyncSession = Depends(get_db),  # noqa: B008
                       _: User = Depends(get_current_user)):  # noqa: B008
    return await ItemService(db).adjust_stock(data)
