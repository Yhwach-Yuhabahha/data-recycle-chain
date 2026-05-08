import { BrowserProvider, Contract } from "ethers";
import { CONTRACT_ADDRESS, CHAIN_ID } from "./contract";

const ABI = [
  "function createRecord(string cid, string dataHash) returns (uint256)",
  "function updateRecord(uint256 id, string cid, string dataHash)",
  "function getRecord(uint256 id) view returns (tuple(uint256 id,string cid,string dataHash,uint256 version,address owner,uint256 timestamp,bool exists))"
];

export async function connectWallet() {
  if (!window.ethereum) throw new Error("MetaMask is required");
  const provider = new BrowserProvider(window.ethereum);
  await provider.send("eth_requestAccounts", []);
  const network = await provider.getNetwork();
  if (Number(network.chainId) !== CHAIN_ID) {
    throw new Error("Please switch MetaMask to Sepolia");
  }
  const signer = await provider.getSigner();
  const contract = new Contract(CONTRACT_ADDRESS, ABI, signer);
  return { provider, signer, contract };
}
