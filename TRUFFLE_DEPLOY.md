# Deploy Contract Using Truffle and Ganache

## Prerequisites

1. **Ganache** - Make sure Ganache is running
2. **Truffle** - Install globally or use npx

## Step 1: Install Truffle

```bash
# Option 1: Install globally
npm install -g truffle

# Option 2: Use npx (no installation needed)
# Just use: npx truffle <command>
```

## Step 2: Start Ganache

1. Open Ganache application
2. Create a new workspace or use an existing one
3. Note the RPC URL (usually `http://127.0.0.1:7545`)
4. Note the Chain ID (usually `1337`)

## Step 3: Deploy the Contract

Run the migration:

```bash
# If Truffle is installed globally
truffle migrate --network ganache

# Or using npx
npx truffle migrate --network ganache

# Or using the npm script
npm run migrate
```

## Step 4: Get the Contract Address

After deployment, Truffle will display the contract address. It will look like:

```
ImageStorage: 0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
```

**Copy this address** - this is what you'll enter in your web application!

## Step 5: Enter Address in Your App

1. Open your application at `http://localhost:3000`
2. Paste the contract address in the "Enter contract address" field
3. Click "Set Contract Address"

## Troubleshooting

### "Error: Could not connect to your Ethereum client"
- Make sure Ganache is running
- Check that the port in `truffle-config.js` matches Ganache's port (usually 7545)

### "Error: Insufficient funds"
- Make sure Ganache accounts have ETH (they should by default)
- Check that you're using the correct network

### "Error: Network ganache not found"
- Make sure `truffle-config.js` exists in the project root
- Check the network name matches: `--network ganache`

### Reset and Redeploy

If you need to redeploy:

```bash
truffle migrate --reset --network ganache
# or
npm run migrate:reset
```

## Verify Deployment

You can verify the contract was deployed by checking:

1. **Ganache**: Look at the transactions - you should see a contract creation transaction
2. **Truffle console**: 
   ```bash
   truffle console --network ganache
   > const instance = await ImageStorage.deployed()
   > instance.address
   ```

## What You'll See

When you run `truffle migrate`, you'll see output like:

```
Compiling your contracts...
===========================
> Compiling ./contracts/ImageStorage.sol
> Artifacts written to /path/to/build/contracts
> Compiled successfully using:
   - solc: 0.8.20+commit.a1b79de6.Emscripten.clang

Starting migrations...
======================
> Network name:    'ganache'
> Network id:     1337
> Block gas limit: 6721975

1_deploy_image_storage.js
=========================
   Deploying 'ImageStorage'
   ------------------------
   > transaction hash:    0x1234...
   > Blocks: 0            Seconds: 0
   > contract address:    0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
   > block number:        1
   > block timestamp:     1234567890
   > account:             0xYourAccount...
   > balance:             99.99 ETH
   > gas used:            123456
   > gas price:           20 gwei
   > value sent:          0 ETH
   > total cost:          0.00246912 ETH

   > Saving migration to chain.
   > Saving artifacts...
   > Total cost:          0.00246912 ETH

Summary
=======
> Total deployments:   1
> Final cost:         0.00246912 ETH
```

The **contract address** is what you need to copy!

