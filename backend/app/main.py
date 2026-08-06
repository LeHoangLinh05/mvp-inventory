from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import get_db, create_tables
from app.api.auth import router as auth_router
from app.api.items import router as items_router
from app.api.reports import router as reports_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    await create_tables()
    async for db in get_db():
        from app.repositories.user_repository import UserRepository
        await UserRepository(db).seed_admin()
        break
    yield

app = FastAPI(title=settings.PROJECT_NAME, version=settings.VERSION,
              openapi_url=f"{settings.API_V1_STR}/openapi.json", lifespan=lifespan)

app.add_middleware(CORSMiddleware, allow_origins=settings.BACKEND_CORS_ORIGINS,
                   allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

app.include_router(auth_router, prefix=settings.API_V1_STR)
app.include_router(items_router, prefix=settings.API_V1_STR)
app.include_router(reports_router, prefix=settings.API_V1_STR)

@app.get("/health")
async def health():
    return {"status": "ok", "environment": settings.ENVIRONMENT}
