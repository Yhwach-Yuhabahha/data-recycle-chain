const hre = require("hardhat");

async function main() {
  const Registry = await hre.ethers.getContractFactory("DataRegistry");
  const registry = await Registry.deploy();
  await registry.deployed();
  console.log("Local DataRegistry deployed to:", registry.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
