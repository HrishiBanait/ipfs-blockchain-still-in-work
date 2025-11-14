# How to Deploy the Smart Contract

## Quick Guide: Deploy to Ganache using Remix IDE

### Step 1: Open Remix IDE
1. Go to https://remix.ethereum.org/ in your browser
2. Make sure MetaMask is installed and connected

### Step 2: Create the Contract File
1. In Remix, click the **"File Explorer"** icon (left sidebar)
2. Click the **"contracts"** folder (or create it if it doesn't exist)
3. Click the **"+"** button to create a new file
4. Name it: `ImageStorage.sol`
5. Copy the entire contents from `contracts/ImageStorage.sol` in this project
6. Paste it into Remix

### Step 3: Compile the Contract
1. Click the **"Solidity Compiler"** icon (left sidebar, looks like a checkmark)
2. Select compiler version: **0.8.0** or higher (e.g., 0.8.20)
3. Click **"Compile ImageStorage.sol"**
4. You should see a green checkmark if successful

### Step 4: Connect to Ganache
1. Make sure **Ganache is running** on your computer
2. In MetaMask:
   - Click the network dropdown (top center)
   - Click **"Add Network"** or **"Add a network manually"**
   - Enter:
     - **Network Name**: `Ganache Local`
     - **RPC URL**: `http://127.0.0.1:7545`
     - **Chain ID**: `1337` (or check Ganache for the actual Chain ID)
     - **Currency Symbol**: `ETH`
   - Click **"Save"**
3. Switch to the **"Ganache Local"** network in MetaMask

### Step 5: Import a Ganache Account to MetaMask
1. Open **Ganache** application
2. You'll see a list of accounts with private keys
3. Click the **key icon** next to any account to reveal the private key
4. Copy the private key
5. In MetaMask:
   - Click the account icon (top right)
   - Click **"Import Account"**
   - Paste the private key
   - Click **"Import"**

### Step 6: Deploy the Contract
1. In Remix, click the **"Deploy & Run Transactions"** icon (left sidebar, looks like Ethereum logo)
2. Select **"Injected Provider - MetaMask"** from the "Environment" dropdown
3. Make sure you're on the **"Ganache Local"** network
4. Click **"Deploy"** button
5. **Approve the transaction** in MetaMask popup
6. Wait for the transaction to complete

### Step 7: Get the Contract Address
1. After deployment, you'll see the contract in the **"Deployed Contracts"** section (bottom of Remix)
2. Expand the contract to see its functions
3. **Copy the contract address** (it starts with `0x` and is about 42 characters long)
   - Example: `0x1234567890abcdef1234567890abcdef12345678`

### Step 8: Enter the Address in Your App
1. Go back to your application at `http://localhost:3000`
2. Paste the contract address in the **"Enter contract address"** field
3. Click **"Set Contract Address"**
4. You should see: "Contract address saved!"

## Alternative: Using Truffle

If you prefer using Truffle:

```bash
# Install Truffle globally
npm install -g truffle

# Initialize Truffle (if not already done)
truffle init

# Create truffle-config.js with Ganache settings
# Then deploy:
truffle migrate --network ganache
```

## Troubleshooting

**"Insufficient funds" error:**
- Make sure you imported a Ganache account with ETH
- Ganache accounts come with 100 ETH by default

**"Network not found" error:**
- Make sure Ganache is running
- Check the RPC URL matches Ganache's port (usually 7545)

**"Contract deployment failed":**
- Check that the contract compiled without errors
- Make sure you're on the Ganache network in MetaMask
- Check the console for specific error messages

## What the Contract Address Looks Like

The contract address is a hexadecimal string that looks like:
```
0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
```

It's always:
- 42 characters long (including `0x`)
- Starts with `0x`
- Contains only letters (a-f) and numbers (0-9)

