from pydantic import BaseModel
from typing import Optional

class ItemCreate(BaseModel):
    sku: str; name: str; description: Optional[str] = None
    price: float; cost_price: float; quantity: int = 0

class ItemUpdate(BaseModel):
    name: Optional[str] = None
    quantity: Optional[int] = None
    price: Optional[float] = None
    cost_price: Optional[float] = None
    is_active: Optional[bool] = None

class ItemResponse(BaseModel):
    id: int; sku: str; name: str; quantity: int
    price: float; cost_price: float
    is_active: bool
    model_config = {"from_attributes": True}

class StockAdjust(BaseModel):
    item_id: int
    delta: int
    reason: Optional[str] = None
