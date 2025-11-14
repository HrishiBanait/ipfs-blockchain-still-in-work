# Quick Start Guide

## Step-by-Step Setup (5 minutes)

### 1. Install Dependencies
```bash
bun install
```

### 2. Start IPFS (Terminal 1)
```bash
ipfs daemon
```
Wait for: "Daemon is ready"

### 3. Start Ganache
- Open Ganache application
- Click "New Workspace" → "Create Workspace"
- Note: RPC URL is `http://127.0.0.1:7545`

### 4. Deploy Contract (Remix IDE)

1. Go to https://remix.ethereum.org/
2. Create new file: `ImageStorage.sol`
3. Copy content from `contracts/ImageStorage.sol` in this project
4. Compile:
   - Select compiler version: 0.8.0 or higher
   - Click "Compile ImageStorage.sol"
5. Deploy:
   - Go to "Deploy & Run Transactions"
   - Environment: "Injected Web3" (MetaMask)
   - Connect MetaMask to Ganache (see step 5)
   - Click "Deploy"
   - **Copy the contract address** (starts with 0x...)

### 5. Setup MetaMask

1. Open MetaMask extension
2. Click network dropdown → "Add Network"
3. Enter:
   - Network Name: `Ganache Local`
   - RPC URL: `http://127.0.0.1:7545`
   - Chain ID: `1337`
   - Currency Symbol: `ETH`
4. Import account:
   - Click account icon → "Import Account"
   - Copy a private key from Ganache
   - Paste and import

### 6. Run Application (Terminal 2)
```bash
bun run dev
```

### 7. Use the App

1. Open http://localhost:3000
2. Click "Connect Wallet" → Approve in MetaMask
3. Paste contract address → Click "Set Contract Address"
4. Upload an image:
   - Drag & drop image
   - Click "Upload to IPFS & Store on Blockchain"
   - Approve transaction in MetaMask
5. Retrieve image:
   - Enter IPFS hash (shown after upload)
   - Click "Retrieve Image"

## Troubleshooting

**"IPFS client not available"**
- Make sure `ipfs daemon` is running
- Check terminal for errors

**"Wallet not connected"**
- Make sure MetaMask is unlocked
- Check that you're on Ganache network

**"Contract address not set"**
- Deploy contract in Remix first
- Copy the full address (0x...)

**Transaction fails**
- Make sure you have ETH (Ganache gives you 100 ETH by default)
- Check that contract address is correct

## What's Happening?

1. **Image Upload**: File is uploaded to IPFS → Returns hash (like `QmXxxx...`)
2. **Blockchain Storage**: Hash is stored in smart contract on Ganache
3. **Retrieval**: Hash is read from blockchain → Used to fetch image from IPFS

The hash acts as a permanent, decentralized reference to your image!

