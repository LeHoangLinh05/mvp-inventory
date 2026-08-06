from sqlalchemy.ext.asyncio import AsyncSession
from fastapi import HTTPException
from app.repositories.item_repository import ItemRepository
from app.schemas.item import ItemCreate, ItemUpdate, StockAdjust

class ItemService:
    def __init__(self, db: AsyncSession):
        self.repo = ItemRepository(db)

    async def list_items(self): return await self.repo.get_all()

    async def get_item(self, item_id: int):
        item = await self.repo.get_by_id(item_id)
        if not item: raise HTTPException(404, "Item not found")
        return item

    async def create_item(self, data: ItemCreate):
        return await self.repo.create(data)

    async def update_item(self, item_id: int, data: ItemUpdate):
        item = await self.get_item(item_id)
        return await self.repo.update(item, data)

    async def adjust_stock(self, data: StockAdjust):
        return await self.repo.adjust_stock(data.item_id, data.delta, data.reason)

    async def profit_report(self):
        items = await self.repo.get_all()
        return [{"name": i.name, "quantity": i.quantity, "price": i.price,
                 "cost_price": i.cost_price,
                 "profit": (i.price - i.cost_price) * i.quantity} for i in items]
