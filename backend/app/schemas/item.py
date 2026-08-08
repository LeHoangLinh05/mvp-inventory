from pydantic import BaseModel


class ItemCreate(BaseModel):
    sku: str
    name: str
    description: str | None = None
    price: float
    quantity: int = 0


class ItemUpdate(BaseModel):
    name: str | None = None
    quantity: int | None = None
    price: float | None = None


class ItemResponse(BaseModel):
    id: int
    sku: str
    name: str
    quantity: int
    price: float
    is_active: bool
    model_config = {"from_attributes": True}


class AdminItemResponse(ItemResponse):
    cost_price: float


class StockAdjust(BaseModel):
    item_id: int
    delta: int
    reason: str | None = None
