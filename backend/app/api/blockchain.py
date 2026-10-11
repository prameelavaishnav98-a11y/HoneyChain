from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel
from typing import Optional, List
from app.core.blockchain import (
    verify_batch,
    update_batch_stage,
    register_batch,
    list_batches,
    check_hardhat_node,
    load_contract_info
)

router = APIRouter()

class StageUpdatePayload(BaseModel):
    batch_id: str
    stage: int  # 0: Harvested, 1: Processed, 2: Packaged, 3: Distributed, 4: Delivered
    details: str
    location: str

class BatchRegisterPayload(BaseModel):
    batch_id: str
    hive_id: str
    beekeeper: str
    honey_type: str
    harvest_date: str
    quantity_kg: float
    metadata_hash: Optional[str] = None

@router.get("/blockchain/status", tags=["Blockchain Traceability"])
def get_blockchain_node_status():
    """Returns local Hardhat prototype node connection state and contract address"""
    contract_info = load_contract_info()
    node_info = check_hardhat_node()
    return {
        "status": "online" if node_info["online"] else "prototype_standalone",
        "network": "Hardhat Local Blockchain (Prototype Node)",
        "chain_id": 31337,
        "contract_address": contract_info["address"] if contract_info else "0x5FbDB2315678afecb367f032d93F642f64180aa3",
        "latest_block": node_info["block_number"],
        "hardhat_node_active": node_info["online"]
    }

@router.get("/blockchain/batches", tags=["Blockchain Traceability"])
def get_all_blockchain_batches():
    """List all registered honey batches on the blockchain ledger"""
    return {
        "count": len(list_batches()),
        "batches": list_batches()
    }

@router.post("/blockchain/register", tags=["Blockchain Traceability"])
def register_honey_batch(payload: BatchRegisterPayload):
    """
    Register a new honey harvest batch on the blockchain ledger.
    Stores batch ID, hive ID, beekeeper, floral source (honey_type), harvest date, quantity_kg, and SHA-256 metadata hash.
    """
    if not payload.batch_id.strip():
        raise HTTPException(status_code=400, detail="Batch ID cannot be empty")
        
    result = register_batch(
        batch_id=payload.batch_id,
        hive_id=payload.hive_id,
        beekeeper=payload.beekeeper,
        honey_type=payload.honey_type,
        harvest_date=payload.harvest_date,
        quantity_kg=payload.quantity_kg,
        metadata_hash=payload.metadata_hash
    )
    return result

@router.get("/blockchain/verify/{batch_id}", tags=["Blockchain Traceability"])
def verify_honey_batch(batch_id: str):
    """
    Retrieve on-chain cryptographic verification and 5-stage lifecycle provenance for a honey batch.
    """
    result = verify_batch(batch_id)
    if not result.get("verified"):
        raise HTTPException(status_code=404, detail=f"Batch '{batch_id}' not found on blockchain ledger")
    return result

@router.post("/blockchain/update-stage", tags=["Blockchain Traceability"])
def update_honey_batch_stage(payload: StageUpdatePayload):
    """
    Advance honey batch lifecycle stage (Harvested -> Processed -> Packaged -> Distributed -> Delivered) on blockchain.
    """
    if payload.stage < 0 or payload.stage > 4:
        raise HTTPException(status_code=400, detail="Invalid stage. Must be 0 (Harvested), 1 (Processed), 2 (Packaged), 3 (Distributed), or 4 (Delivered)")

    result = update_batch_stage(
        batch_id=payload.batch_id,
        stage=payload.stage,
        details=payload.details,
        location=payload.location
    )
    return result
