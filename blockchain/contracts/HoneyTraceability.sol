// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title HoneyTraceability
 * @dev Smart Contract for Honey Batch Lifecycle Traceability in HoneyChain (SIH 2026 Prototype)
 */
contract HoneyTraceability {

    enum Stage {
        Harvested,   // 0
        Processed,   // 1
        Packaged,    // 2
        Distributed, // 3
        Delivered    // 4
    }

    struct Batch {
        string batchId;
        string hiveId;
        string beekeeper;
        string honeyType;
        string harvestDate;
        uint256 quantityKg;
        bytes32 metadataHash;
        Stage currentStage;
        uint256 timestamp;
        bool exists;
    }

    struct StageRecord {
        Stage stage;
        string details;
        string location;
        uint256 timestamp;
        address updatedBy;
    }

    mapping(string => Batch) private batches;
    mapping(string => StageRecord[]) private batchHistory;
    string[] public allBatchIds;

    event BatchRegistered(
        string indexed batchId,
        string hiveId,
        string beekeeper,
        bytes32 metadataHash,
        uint256 timestamp
    );

    event StageUpdated(
        string indexed batchId,
        Stage stage,
        string details,
        string location,
        uint256 timestamp,
        address updatedBy
    );

    function registerBatch(
        string memory _batchId,
        string memory _hiveId,
        string memory _beekeeper,
        string memory _honeyType,
        string memory _harvestDate,
        uint256 _quantityKg,
        bytes32 _metadataHash
    ) external {
        require(!batches[_batchId].exists, "Batch ID already registered");
        require(bytes(_batchId).length > 0, "Batch ID cannot be empty");

        Batch memory newBatch = Batch({
            batchId: _batchId,
            hiveId: _hiveId,
            beekeeper: _beekeeper,
            honeyType: _honeyType,
            harvestDate: _harvestDate,
            quantityKg: _quantityKg,
            metadataHash: _metadataHash,
            currentStage: Stage.Harvested,
            timestamp: block.timestamp,
            exists: true
        });

        batches[_batchId] = newBatch;
        allBatchIds.push(_batchId);

        StageRecord memory initialRecord = StageRecord({
            stage: Stage.Harvested,
            details: "Honey raw harvest recorded at apiary",
            location: _hiveId,
            timestamp: block.timestamp,
            updatedBy: msg.sender
        });
        batchHistory[_batchId].push(initialRecord);

        emit BatchRegistered(_batchId, _hiveId, _beekeeper, _metadataHash, block.timestamp);
    }

    function updateStage(
        string memory _batchId,
        uint8 _stage,
        string memory _details,
        string memory _location
    ) external {
        require(batches[_batchId].exists, "Batch ID does not exist");
        require(_stage <= uint8(Stage.Delivered), "Invalid stage enum");

        batches[_batchId].currentStage = Stage(_stage);

        StageRecord memory record = StageRecord({
            stage: Stage(_stage),
            details: _details,
            location: _location,
            timestamp: block.timestamp,
            updatedBy: msg.sender
        });
        batchHistory[_batchId].push(record);

        emit StageUpdated(_batchId, Stage(_stage), _details, _location, block.timestamp, msg.sender);
    }

    function getBatch(string memory _batchId) external view returns (
        string memory batchId,
        string memory hiveId,
        string memory beekeeper,
        string memory honeyType,
        string memory harvestDate,
        uint256 quantityKg,
        bytes32 metadataHash,
        uint8 currentStage,
        uint256 timestamp,
        bool exists
    ) {
        require(batches[_batchId].exists, "Batch not found");
        Batch memory b = batches[_batchId];
        return (
            b.batchId,
            b.hiveId,
            b.beekeeper,
            b.honeyType,
            b.harvestDate,
            b.quantityKg,
            b.metadataHash,
            uint8(b.currentStage),
            b.timestamp,
            b.exists
        );
    }

    function getBatchHistory(string memory _batchId) external view returns (StageRecord[] memory) {
        require(batches[_batchId].exists, "Batch not found");
        return batchHistory[_batchId];
    }

    function getAllBatchCount() external view returns (uint256) {
        return allBatchIds.length;
    }
}
