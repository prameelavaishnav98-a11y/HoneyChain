const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("HoneyTraceability Smart Contract", function () {
  let contract;
  let owner;

  beforeEach(async function () {
    [owner] = await ethers.getSigners();
    const HoneyTraceability = await ethers.getContractFactory("HoneyTraceability");
    contract = await HoneyTraceability.deploy();
    if (contract.deployed) {
      await contract.deployed();
    }
  });

  it("Should register a new honey batch with cryptographic metadata hash", async function () {
    const metadataHash = ethers.utils.keccak256(ethers.utils.toUtf8Bytes("Mustard Honey Lab Certificate LAB-FSSAI-2026-8819"));
    const tx = await contract.registerBatch(
      "HC-2026-MUSTARD-089",
      "HIVE-BHP-01",
      "Rajesh Kumar",
      "Mustard Blossom",
      "2026-02-18",
      120,
      metadataHash
    );
    await tx.wait();

    const batch = await contract.getBatch("HC-2026-MUSTARD-089");
    expect(batch.batchId).to.equal("HC-2026-MUSTARD-089");
    expect(batch.hiveId).to.equal("HIVE-BHP-01");
    expect(batch.beekeeper).to.equal("Rajesh Kumar");
    expect(batch.honeyType).to.equal("Mustard Blossom");
    expect(batch.quantityKg).to.equal(120);
    expect(batch.metadataHash).to.equal(metadataHash);
    expect(batch.currentStage).to.equal(0); // Harvested
    expect(batch.exists).to.be.true;
  });

  it("Should advance batch lifecycle stages: Harvest -> Processed -> Packaged -> Distributed", async function () {
    const metadataHash = ethers.utils.keccak256(ethers.utils.toUtf8Bytes("Acacia Honey Certificate"));
    await contract.registerBatch(
      "HC-2026-ACACIA-104",
      "HIVE-KSH-12",
      "Farooq Ahmad",
      "White Acacia Blossom",
      "2026-03-04",
      85,
      metadataHash
    );

    // 1: Processed
    await contract.updateStage("HC-2026-ACACIA-104", 1, "Cold extraction", "Kashmir Processing Center");
    // 2: Packaged
    await contract.updateStage("HC-2026-ACACIA-104", 2, "Sealed into glass jars", "Srinagar Packaging Facility");
    // 3: Distributed
    await contract.updateStage("HC-2026-ACACIA-104", 3, "Dispatched to Delhi Distribution Hub", "North Logistics Hub");

    const batch = await contract.getBatch("HC-2026-ACACIA-104");
    expect(batch.currentStage).to.equal(3); // Distributed

    const history = await contract.getBatchHistory("HC-2026-ACACIA-104");
    expect(history.length).to.equal(4); // Harvested, Processed, Packaged, Distributed
    expect(history[1].stage).to.equal(1);
    expect(history[2].stage).to.equal(2);
    expect(history[3].stage).to.equal(3);
    expect(history[3].location).to.equal("North Logistics Hub");
  });

  it("Should prevent duplicate batch registration", async function () {
    const metadataHash = ethers.utils.keccak256(ethers.utils.toUtf8Bytes("Cert"));
    await contract.registerBatch("HC-DUP-001", "HIVE-01", "Beekeeper", "Flora", "2026-03-01", 50, metadataHash);

    await expect(
      contract.registerBatch("HC-DUP-001", "HIVE-01", "Beekeeper", "Flora", "2026-03-01", 50, metadataHash)
    ).to.be.revertedWith("Batch ID already registered");
  });

  it("Should prevent updating stage for non-existent batch", async function () {
    await expect(
      contract.updateStage("HC-NONEXISTENT", 1, "Details", "Location")
    ).to.be.revertedWith("Batch ID does not exist");
  });
});
