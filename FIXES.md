# Critical fixes applied

- Replaced the broken Hardhat 3 + toolbox root stack with a stable Hardhat 2 + ethers v5 setup.
- Removed the root toolbox dependency that caused HH801 and `hardhat/types/config` errors.
- Converted deploy scripts to ethers v5 syntax (`deployed()` / `address`).
- Removed BOM risk and rewrote the Solidity file cleanly.
- Fixed backend record JSON serialization by converting BigInt fields to strings.
- Simplified the backend package to remove unused dependencies.
- Set a safe placeholder contract address in the frontend until Sepolia deployment writes the real address.
