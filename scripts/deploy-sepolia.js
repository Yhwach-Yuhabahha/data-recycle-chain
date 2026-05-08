const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const Registry = await hre.ethers.getContractFactory("DataRegistry");
  const registry = await Registry.deploy();
  await registry.deployed();

  console.log("DataRegistry deployed to:", registry.address);

  const frontendConfig = path.join(__dirname, "../frontend/src/contract.js");
  fs.writeFileSync(
    frontendConfig,
    `export const CONTRACT_ADDRESS = "${registry.address}";\nexport const CHAIN_ID = 11155111;\n`
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
