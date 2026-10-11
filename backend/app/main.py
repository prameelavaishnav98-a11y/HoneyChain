from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.health import router as health_router
from app.api.beekeeping import router as beekeeping_router
from app.api.blockchain import router as blockchain_router

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="HoneyChain API - Blockchain-Based Honey Traceability & Smart Beekeeping Management System",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Configuration
origins = settings.cors_origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins if origins else ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Root endpoint
@app.get("/")
def root():
    return {
        "message": "Welcome to HoneyChain API",
        "system": settings.PROJECT_NAME,
        "docs": "/docs",
        "health_check": f"{settings.API_V1_STR}/health"
    }

# Include API v1 Routers
app.include_router(health_router, prefix=settings.API_V1_STR)
app.include_router(beekeeping_router, prefix=settings.API_V1_STR)
app.include_router(blockchain_router, prefix=settings.API_V1_STR)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)
