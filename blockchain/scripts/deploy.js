const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("🚀 Deploying HoneyTraceability Smart Contract to Hardhat Network...");

  const HoneyTraceability = await hre.ethers.getContractFactory("HoneyTraceability");
  const contract = await HoneyTraceability.deploy();

  if (contract.deployed) {
    await contract.deployed();
  } else if (contract.waitForDeployment) {
    await contract.waitForDeployment();
  }

  const contractAddress = contract.address || (await contract.getAddress());
  console.log(`✅ HoneyTraceability Contract deployed to: ${contractAddress}`);

  // Dual-compatible keccak256 metadata hash helper
  let sampleMetadataHash;
  if (hre.ethers.utils && hre.ethers.utils.keccak256) {
    sampleMetadataHash = hre.ethers.utils.keccak256(hre.ethers.utils.toUtf8Bytes("Mustard Honey Lab Certificate LAB-FSSAI-2026-8819"));
  } else {
    sampleMetadataHash = hre.ethers.keccak256(hre.ethers.toUtf8Bytes("Mustard Honey Lab Certificate LAB-FSSAI-2026-8819"));
  }
  
  const tx1 = await contract.registerBatch(
    "HC-2026-MUSTARD-089",
    "HIVE-BHP-01",
    "Rajesh Kumar (Certified Organic Beekeeper)",
    "Mustard Blossom",
    "2026-02-18",
    120,
    sampleMetadataHash
  );
  await tx1.wait();
  console.log("📦 Registered demo batch HC-2026-MUSTARD-089 on-chain");

  const tx2 = await contract.updateStage(
    "HC-2026-MUSTARD-089",
    1, // Processed
    "Moisture filtration and cold centrifuge processing completed",
    "Bharatpur Processing Facility"
  );
  await tx2.wait();

  const tx3 = await contract.updateStage(
    "HC-2026-MUSTARD-089",
    2, // Packaged
    "Sealed into 500g glass jars with tamper-evident seal",
    "Bharatpur Packaging Plant"
  );
  await tx3.wait();
  console.log("⛓️ Updated demo batch stages to Packaged (Stage 2)");

  // Export contract deployment info & ABI for FastAPI backend
  const artifact = await hre.artifacts.readArtifact("HoneyTraceability");
  const contractInfo = {
    address: contractAddress,
    network: "Hardhat Local Node (Prototype)",
    chainId: 31337,
    abi: artifact.abi
  };

  const targetPath = path.join(__dirname, "../../backend/app/core/contract_info.json");
  fs.writeFileSync(targetPath, JSON.stringify(contractInfo, null, 2));
  console.log(`📄 Saved contract deployment metadata to: ${targetPath}`);
}

main().catch((error) => {
  console.error("❌ Deployment failed:", error);
  process.exitCode = 1;
});
