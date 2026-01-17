from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers.ip_router import router as ip_router
from app.core.handlers import register_exception_handlers

app = FastAPI(
    title="IP Analyzer API",
    description="API para análisis de direcciones IP privadas",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

register_exception_handlers(app)
app.include_router(ip_router, prefix="/api/v1")
