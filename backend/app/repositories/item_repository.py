from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.inventory import Item, StockMovement
from app.schemas.item import ItemCreate, ItemUpdate


class ItemRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_all(self, skip: int = 0, limit: int = 100) -> list[Item]:
        result = await self.db.execute(select(Item).where(Item.is_active == True).offset(skip).limit(limit))
        return list(result.scalars().all())

    async def get_by_id(self, item_id: int) -> Item | None:
        result = await self.db.execute(select(Item).where(Item.id == item_id))
        return result.scalar_one_or_none()

    async def create(self, data: ItemCreate) -> Item:
        item = Item(**data.model_dump())
        self.db.add(item); await self.db.commit(); await self.db.refresh(item)
        return item

    async def update(self, item: Item, data: ItemUpdate) -> Item:
        for field, val in data.model_dump(exclude_none=True).items():
            setattr(item, field, val)
        await self.db.commit(); await self.db.refresh(item)
        return item

    async def adjust_stock(self, item_id: int, delta: int, reason: str | None) -> Item:
        result = await self.db.execute(
            select(Item).where(Item.id == item_id).with_for_update()
        )
        item = result.scalar_one_or_none()
        if not item:
            raise ValueError("Item not found")
        if item.quantity + delta < 0:
            raise ValueError("Insufficient stock")
        item.quantity += delta
        movement = StockMovement(item_id=item_id, delta=delta, reason=reason)
        self.db.add(movement)
        await self.db.commit()
        await self.db.refresh(item)
        return item
