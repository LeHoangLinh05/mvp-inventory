from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.database import get_db
from app.schemas.item import ItemCreate, ItemUpdate, ItemResponse, StockAdjust
from app.services.item_service import ItemService
from app.api.deps import get_current_user
from app.models.inventory import User

router = APIRouter(prefix="/items", tags=["Items"])

@router.get("/", response_model=list[ItemResponse])
async def list_items(db: AsyncSession = Depends(get_db),
                     _: User = Depends(get_current_user)):
    return await ItemService(db).list_items()

@router.post("/", response_model=ItemResponse, status_code=status.HTTP_201_CREATED)
async def create_item(item_in: ItemCreate, db: AsyncSession = Depends(get_db),
                      _: User = Depends(get_current_user)):
    return await ItemService(db).create_item(item_in)

@router.put("/{item_id}", response_model=ItemResponse)
async def update_item(item_id: int, item_in: ItemUpdate,
                      db: AsyncSession = Depends(get_db),
                      _: User = Depends(get_current_user)):
    return await ItemService(db).update_item(item_id, item_in)

@router.post("/adjust-stock", response_model=ItemResponse)
async def adjust_stock(data: StockAdjust, db: AsyncSession = Depends(get_db),
                       _: User = Depends(get_current_user)):
    return await ItemService(db).adjust_stock(data)
