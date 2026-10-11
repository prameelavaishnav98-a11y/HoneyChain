import logging
from sqlalchemy import create_engine, text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from app.core.config import settings

logger = logging.getLogger(__name__)

# SQLAlchemy setup
try:
    engine = create_engine(
        settings.DATABASE_URL,
        pool_pre_ping=True,
        pool_recycle=3600,
        echo=False
    )
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
except Exception as e:
    logger.warning(f"Database engine creation warning: {e}")
    engine = None
    SessionLocal = None

Base = declarative_base()

def get_db():
    """Dependency to get DB session per request"""
    if SessionLocal is None:
        yield None
        return
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def check_db_connection() -> dict:
    """Utility to test MySQL DB connectivity without throwing uncaught server errors"""
    if engine is None:
        return {"connected": False, "message": "Database engine not initialized"}
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
        return {"connected": True, "message": "Connected successfully to MySQL"}
    except Exception as e:
        return {"connected": False, "message": str(e)}
