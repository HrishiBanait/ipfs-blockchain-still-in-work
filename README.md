# IPFS + Blockchain Image Storage

A web application that stores images on IPFS (InterPlanetary File System) and saves the IPFS hash on the Ethereum blockchain using Ganache.

## Features

- 📤 Upload images to IPFS
- 🔗 Store IPFS hashes on Ethereum blockchain
- 📥 Retrieve images using blockchain-stored hashes
- 🖼️ View all stored images
- 💼 MetaMask wallet integration

## Quick Start

### Prerequisites

1. **Bun** - JavaScript runtime (https://bun.sh)
2. **Ganache** - Local Ethereum blockchain (https://trufflesuite.com/ganache/)
3. **IPFS** - InterPlanetary File System (https://ipfs.io/install/)
4. **MetaMask** - Browser extension (https://metamask.io/)

### Installation

```bash
# Install dependencies
bun install
```

### Setup

1. **Start IPFS daemon** (in a separate terminal):
   ```bash
   ipfs daemon
   ```

2. **Start Ganache**:
   - Open Ganache application
   - Create a new workspace
   - Note the RPC URL (usually `http://127.0.0.1:7545`)

3. **Deploy Smart Contract**:
   - Open Remix IDE: https://remix.ethereum.org/
   - Copy `contracts/ImageStorage.sol` to Remix
   - Compile and deploy to Ganache network
   - Copy the deployed contract address

4. **Configure MetaMask**:
   - Add Ganache network to MetaMask
   - Import a Ganache account using private key

### Run the Application

```bash
bun run dev
```

Open `http://localhost:3000` in your browser.

## Usage

1. **Connect Wallet**: Click "Connect Wallet" and approve in MetaMask
2. **Set Contract**: Paste your deployed contract address and click "Set Contract Address"
3. **Upload Image**: 
   - Drag & drop or click to select an image
   - Click "Upload to IPFS & Store on Blockchain"
   - Wait for transaction confirmation
4. **Retrieve Image**: 
   - Enter IPFS hash or index number
   - Click "Retrieve Image"

## Project Structure

```
.
├── contracts/
│   └── ImageStorage.sol    # Smart contract for storing IPFS hashes
├── src/
│   ├── app.js              # Main application logic
│   ├── blockchain.js       # Ethereum blockchain integration
│   └── ipfs.js             # IPFS integration
├── index.html              # Frontend HTML
├── styles.css              # Styling
├── server.js               # Development server
└── DEPLOYMENT.md           # Detailed deployment guide
```

## Technologies

- **Frontend**: HTML, CSS, JavaScript (ES6 modules)
- **Blockchain**: Ethereum, Solidity, ethers.js
- **Storage**: IPFS, ipfs-http-client
- **Runtime**: Bun

## Detailed Setup

For detailed setup instructions, troubleshooting, and alternative configurations, see [DEPLOYMENT.md](./DEPLOYMENT.md).

## License

MIT
