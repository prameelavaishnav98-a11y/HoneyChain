from fastapi import APIRouter, HTTPException, status
from typing import List
from datetime import datetime
from app.schemas.beekeeping import (
    HiveCreate, HiveOut,
    HarvestCreate, HarvestOut,
    BatchCreate, BatchOut
)

router = APIRouter()

# Initial in-memory data store with realistic beekeeping demo data
_hives_db = [
    {
        "id": 1,
        "hive_code": "HIVE-BHP-01",
        "location": "Bharatpur Apiary (Sector 4)",
        "hive_type": "Langstroth 10-Frame",
        "colony_status": "Active & Healthy",
        "created_at": "2026-01-15T08:30:00Z",
        "temp_c": 34.8,
        "humidity_pct": 58.0,
        "weight_kg": 24.5
    },
    {
        "id": 2,
        "hive_code": "HIVE-BHP-02",
        "location": "Bharatpur Apiary (Sector 4)",
        "hive_type": "Langstroth 10-Frame",
        "colony_status": "Active & Healthy",
        "created_at": "2026-01-15T09:00:00Z",
        "temp_c": 35.1,
        "humidity_pct": 56.5,
        "weight_kg": 26.2
    },
    {
        "id": 3,
        "hive_code": "HIVE-KSM-12",
        "location": "Kashmir Valley (Forest Site B)",
        "hive_type": "Top Bar Hive",
        "colony_status": "Active",
        "created_at": "2026-02-01T10:15:00Z",
        "temp_c": 33.9,
        "humidity_pct": 62.0,
        "weight_kg": 21.8
    }
]

_harvests_db = [
    {
        "id": 101,
        "harvest_date": "2026-02-18",
        "honey_type": "Mustard Blossom",
        "quantity_kg": 120.5,
        "hive_id": "HIVE-BHP-01",
        "location": "Bharatpur Apiary",
        "created_at": "2026-02-18T14:20:00Z"
    },
    {
        "id": 102,
        "harvest_date": "2026-03-04",
        "honey_type": "White Acacia",
        "quantity_kg": 95.0,
        "hive_id": "HIVE-KSM-12",
        "location": "Kashmir Valley",
        "created_at": "2026-03-04T16:45:00Z"
    }
]

_batches_db = [
    {
        "id": 1,
        "batch_id": "HC-2026-MUSTARD-089",
        "floral_source": "Mustard Blossom",
        "total_quantity_kg": 120.5,
        "harvest_ids": [101],
        "location": "Bharatpur Apiary",
        "status": "Lab Certified & Sealed",
        "purity_score": "99.4%",
        "created_at": "2026-02-20T10:00:00Z"
    },
    {
        "id": 2,
        "batch_id": "HC-2026-ACACIA-104",
        "floral_source": "White Acacia",
        "total_quantity_kg": 95.0,
        "harvest_ids": [102],
        "location": "Kashmir Valley",
        "status": "Lab Certified & Sealed",
        "purity_score": "98.9%",
        "created_at": "2026-03-06T11:30:00Z"
    }
]

# --- Hives Endpoints ---
@router.get("/hives", response_model=List[HiveOut], tags=["Beekeeping"])
def get_hives():
    return _hives_db

@router.post("/hives", response_model=HiveOut, status_code=status.HTTP_201_CREATED, tags=["Beekeeping"])
def create_hive(hive: HiveCreate):
    new_id = len(_hives_db) + 1
    new_hive = {
        "id": new_id,
        "hive_code": hive.hive_code,
        "location": hive.location,
        "hive_type": hive.hive_type,
        "colony_status": hive.colony_status,
        "created_at": datetime.utcnow().isoformat() + "Z",
        "temp_c": 34.5,
        "humidity_pct": 58.0,
        "weight_kg": 20.0
    }
    _hives_db.append(new_hive)
    return new_hive

# --- Harvests Endpoints ---
@router.get("/harvests", response_model=List[HarvestOut], tags=["Beekeeping"])
def get_harvests():
    return _harvests_db

@router.post("/harvests", response_model=HarvestOut, status_code=status.HTTP_201_CREATED, tags=["Beekeeping"])
def create_harvest(harvest: HarvestCreate):
    new_id = 100 + len(_harvests_db) + 1
    new_harvest = {
        "id": new_id,
        "harvest_date": harvest.harvest_date,
        "honey_type": harvest.honey_type,
        "quantity_kg": harvest.quantity_kg,
        "hive_id": harvest.hive_id,
        "location": harvest.location,
        "created_at": datetime.utcnow().isoformat() + "Z"
    }
    _harvests_db.append(new_harvest)
    return new_harvest

# --- Batches Endpoints ---
@router.get("/batches", response_model=List[BatchOut], tags=["Beekeeping"])
def get_batches():
    return _batches_db

@router.post("/batches", response_model=BatchOut, status_code=status.HTTP_201_CREATED, tags=["Beekeeping"])
def create_batch(batch: BatchCreate):
    new_id = len(_batches_db) + 1
    new_batch = {
        "id": new_id,
        "batch_id": batch.batch_id,
        "floral_source": batch.floral_source,
        "total_quantity_kg": batch.total_quantity_kg,
        "harvest_ids": batch.harvest_ids,
        "location": batch.location,
        "status": "Harvested & Registered",
        "purity_score": "Pending Lab Test",
        "created_at": datetime.utcnow().isoformat() + "Z"
    }
    _batches_db.append(new_batch)
    return new_batch
