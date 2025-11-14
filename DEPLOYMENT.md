# Deployment Guide

## Prerequisites

1. **Ganache** - Local Ethereum blockchain
   - Download from: https://trufflesuite.com/ganache/
   - Or install via npm: `npm install -g ganache`

2. **IPFS** - InterPlanetary File System
   - Download from: https://ipfs.io/install/
   - Or install via npm: `npm install -g ipfs`

3. **MetaMask** - Browser extension for wallet management
   - Install from: https://metamask.io/

4. **Remix IDE** or **Truffle** - For smart contract deployment
   - Remix: https://remix.ethereum.org/ (online, no installation needed)

## Setup Steps

### 1. Install Dependencies

```bash
bun install
```

### 2. Start IPFS Node

Open a terminal and run:

```bash
ipfs daemon
```

This will start a local IPFS node on `http://localhost:5001`.

**Alternative**: If you don't want to run a local IPFS node, you can use a service like:
- **Infura IPFS**: Sign up at https://infura.io/ and get API credentials
- **Pinata**: Sign up at https://pinata.cloud/ for IPFS pinning service

### 3. Start Ganache

Open Ganache and create a new workspace:
- Click "New Workspace"
- Name it (e.g., "IPFS Image Storage")
- Click "Create Workspace"

Ganache will start on `http://127.0.0.1:7545` by default.

**Important**: Save the private keys from Ganache accounts - you'll need one for deployment.

### 4. Deploy Smart Contract

#### Option A: Using Remix IDE (Recommended for beginners)

1. Go to https://remix.ethereum.org/
2. Create a new file `ImageStorage.sol` in the `contracts` folder
3. Copy the contents from `contracts/ImageStorage.sol` in this project
4. Compile the contract:
   - Select Solidity compiler version 0.8.0 or higher
   - Click "Compile ImageStorage.sol"
5. Deploy the contract:
   - Go to "Deploy & Run Transactions" tab
   - Select "Injected Web3" as environment (connect MetaMask)
   - In MetaMask, add Ganache network:
     - Network Name: Ganache Local
     - RPC URL: http://127.0.0.1:7545
     - Chain ID: 1337 (or check Ganache)
     - Currency Symbol: ETH
   - Import a Ganache account to MetaMask using a private key
   - Click "Deploy" in Remix
   - Copy the deployed contract address

#### Option B: Using Truffle

```bash
npm install -g truffle
truffle init
# Copy ImageStorage.sol to contracts/
# Configure truffle-config.js for Ganache
truffle migrate --network ganache
```

### 5. Configure MetaMask

1. Open MetaMask extension
2. Click network dropdown → "Add Network"
3. Add Ganache network:
   - Network Name: Ganache Local
   - RPC URL: http://127.0.0.1:7545
   - Chain ID: 1337
   - Currency Symbol: ETH
4. Import an account from Ganache:
   - Click account icon → "Import Account"
   - Paste a private key from Ganache

### 6. Start the Application

```bash
bun run dev
```

Or:

```bash
bun run server.js
```

The application will be available at `http://localhost:3000`

### 7. Use the Application

1. Open `http://localhost:3000` in your browser
2. Click "Connect Wallet" and approve MetaMask connection
3. Paste the deployed contract address and click "Set Contract Address"
4. Upload an image:
   - Click the upload area or drag & drop an image
   - Click "Upload to IPFS & Store on Blockchain"
   - Wait for the transaction to complete
5. Retrieve an image:
   - Enter the IPFS hash or index number
   - Click "Retrieve Image"

## Troubleshooting

### IPFS Connection Issues

If you get "IPFS client not available":
- Make sure `ipfs daemon` is running
- Check that it's accessible at `http://localhost:5001`
- Or configure IPFS service credentials in `src/ipfs.js`

### Blockchain Connection Issues

- Ensure Ganache is running
- Check that MetaMask is connected to the Ganache network
- Verify the contract address is correct
- Make sure you have ETH in your Ganache account (should have plenty by default)

### Contract Deployment Issues

- Ensure you're using Solidity 0.8.0 or higher
- Check that you have enough gas (Ganache provides plenty)
- Verify the network is set to Ganache in MetaMask

## Alternative: Using Public IPFS Services

If you don't want to run a local IPFS node, you can modify `src/ipfs.js` to use:

1. **Infura IPFS**:
   ```javascript
   const ipfs = create({
     host: 'ipfs.infura.io',
     port: 5001,
     protocol: 'https',
     headers: {
       authorization: 'Basic ' + btoa(INFURA_PROJECT_ID + ':' + INFURA_PROJECT_SECRET)
     }
   });
   ```

2. **Pinata**:
   ```javascript
   const ipfs = create({
     host: 'api.pinata.cloud',
     port: 443,
     protocol: 'https',
     headers: {
       pinata_api_key: YOUR_PINATA_API_KEY,
       pinata_secret_api_key: YOUR_PINATA_SECRET_KEY
     }
   });
   ```

## Security Notes

- Never commit private keys or API secrets to version control
- Use environment variables for sensitive credentials
- In production, use a proper IPFS pinning service
- Consider using a testnet (like Sepolia) instead of Ganache for testing

