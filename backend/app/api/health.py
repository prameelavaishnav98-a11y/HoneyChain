from fastapi import APIRouter
from datetime import datetime
from app.core.config import settings
from app.core.database import check_db_connection

router = APIRouter()

@router.get("/health", tags=["Health"])
def health_check():
    """
    Health check endpoint returning system status, timestamp, and database check.
    """
    db_status = check_db_connection()
    return {
        "status": "online",
        "app": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "timestamp": datetime.utcnow().isoformat() + "Z",
        "database": db_status
    }
