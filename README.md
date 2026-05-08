# Data Recycle Chain

A deploy-ready SaaS starter kit for versioned data storage with blockchain proof, IPFS storage, and a professional dashboard.

## What is included
- Solidity smart contracts
- Hardhat config for Sepolia
- Node.js backend API
- React + Vite frontend
- GitHub Actions CI
- Render/Vercel-ready config
- Stripe and Pinata env placeholders

## Run locally

### 1) Install dependencies
Install dependencies in the root, backend, and frontend folders separately.

### 2) Compile contracts
```bash
npm install
npm run compile
```

### 3) Start backend
```bash
cd backend
npm install
npm run dev
```

### 4) Start frontend
```bash
cd frontend
npm install
npm run dev
```

## Deploy to Sepolia
1. Put `SEPOLIA_RPC_URL` and `SEPOLIA_PRIVATE_KEY` in `.env`
2. Run:
```bash
npm run deploy:sepolia
```

## Notes
- The repo is deployment-ready, but you still need your own RPC endpoint, wallet key, Pinata/Stripe secrets, and hosting accounts.
