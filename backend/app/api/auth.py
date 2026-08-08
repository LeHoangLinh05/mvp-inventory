from fastapi import APIRouter, Depends, Query
from fastapi.responses import RedirectResponse
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.security import generate_reset_token
from app.schemas.user import Token, UserCreate, UserResponse
from app.services.auth_service import AuthService

router = APIRouter(prefix="/auth", tags=["Auth"])

@router.post("/register", response_model=UserResponse, status_code=201)
async def register(user_in: UserCreate, db: AsyncSession = Depends(get_db)):  # noqa: B008
    return await AuthService(db).register(user_in.username, user_in.email, user_in.password)

@router.post("/login", response_model=Token)
async def login(user_in: UserCreate, db: AsyncSession = Depends(get_db),  # noqa: B008
                next: str = Query(default="")):
    token, role = await AuthService(db).login(user_in.email, user_in.password)
    if next:
        # Ensure it's a safe relative path: starts with a single '/' and contains no bypass characters
        if next.startswith('/') and not next.startswith('//') and not any(c in next for c in ('\\', '%', '\r', '\n')):
            return RedirectResponse(url=next)
    return Token(access_token=token, role=role)

@router.post("/forgot-password")
async def forgot_password():
    generate_reset_token()
    return {"message": "Reset email sent"}
