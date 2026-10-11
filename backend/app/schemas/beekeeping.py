from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

# --- Hive Schemas ---
class HiveBase(BaseModel):
    hive_code: str
    location: str
    hive_type: str = "Langstroth"
    colony_status: str = "Active"

class HiveCreate(HiveBase):
    pass

class HiveOut(HiveBase):
    id: int
    created_at: str
    temp_c: float = 34.5
    humidity_pct: float = 58.0
    weight_kg: float = 24.5

# --- Harvest Schemas ---
class HarvestBase(BaseModel):
    harvest_date: str
    honey_type: str
    quantity_kg: float
    hive_id: str
    location: str

class HarvestCreate(HarvestBase):
    pass

class HarvestOut(HarvestBase):
    id: int
    created_at: str

# --- Batch Schemas ---
class BatchBase(BaseModel):
    batch_id: str
    floral_source: str
    total_quantity_kg: float
    harvest_ids: List[int] = []
    location: str

class BatchCreate(BatchBase):
    pass

class BatchOut(BatchBase):
    id: int
    status: str = "Harvested & Registered"
    purity_score: str = "99.2%"
    created_at: str
