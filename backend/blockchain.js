const { ethers } = require("ethers");

const ABI = [
  "function createRecord(string cid, string dataHash) returns (uint256)",
  "function updateRecord(uint256 id, string cid, string dataHash)",
  "function getRecord(uint256 id) view returns (tuple(uint256 id,string cid,string dataHash,uint256 version,address owner,uint256 timestamp,bool exists))"
];

function getProvider() {
  return new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);
}

function getWallet() {
  return new ethers.Wallet(process.env.SEPOLIA_PRIVATE_KEY, getProvider());
}

function getContract() {
  const address = process.env.CONTRACT_ADDRESS;
  if (!address) throw new Error("CONTRACT_ADDRESS is missing");
  return new ethers.Contract(address, ABI, getWallet());
}

module.exports = { getContract };
