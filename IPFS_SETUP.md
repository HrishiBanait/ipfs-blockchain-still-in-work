# IPFS Setup Guide

## The 403 Forbidden Error

If you're getting a `403 Forbidden` error when uploading to IPFS, it's because your local IPFS node needs to be configured to allow CORS (Cross-Origin Resource Sharing) from your browser.

## Solution 1: Configure IPFS CORS (Recommended for Local Development)

### Step 1: Start IPFS Daemon
```bash
# Windows PowerShell (if IPFS is in current directory):
.\ipfs daemon

# Or if IPFS is in PATH:
ipfs daemon
```

### Step 2: Configure CORS (in a new terminal)

While the daemon is running, open a new terminal and run:

**Windows PowerShell:**
```powershell
# Navigate to IPFS directory first (if needed)
cd C:\Users\Hrishikesh Banait\code\kubo_\kubo

# Allow CORS from localhost
.\ipfs config --json API.HTTPHeaders.Access-Control-Allow-Origin '["http://localhost:3000", "http://127.0.0.1:3000"]'
.\ipfs config --json API.HTTPHeaders.Access-Control-Allow-Methods '["PUT", "POST", "GET"]'
.\ipfs config --json API.HTTPHeaders.Access-Control-Allow-Credentials '["true"]'
```

**Linux/Mac:**
```bash
# Allow CORS from localhost
ipfs config --json API.HTTPHeaders.Access-Control-Allow-Origin '["http://localhost:3000", "http://127.0.0.1:3000"]'
ipfs config --json API.HTTPHeaders.Access-Control-Allow-Methods '["PUT", "POST", "GET"]'
ipfs config --json API.HTTPHeaders.Access-Control-Allow-Credentials '["true"]'
```

### Step 3: Restart IPFS Daemon

Stop the IPFS daemon (Ctrl+C) and restart it:
```bash
ipfs daemon
```

### Step 4: Verify CORS is Enabled

You can check your IPFS config:
```bash
ipfs config API.HTTPHeaders
```

## Solution 2: Use IPFS Service (Easier for Production)

Instead of running a local IPFS node, you can use a service like **Pinata** or **Infura**.

### Option A: Using Pinata (Free tier available)

1. Sign up at https://pinata.cloud/
2. Get your API Key and Secret
3. Update `src/ipfs.js`:

```javascript
export async function initIPFS() {
  try {
    ipfsClient = create({
      host: 'api.pinata.cloud',
      port: 443,
      protocol: 'https',
      headers: {
        pinata_api_key: 'YOUR_PINATA_API_KEY',
        pinata_secret_api_key: 'YOUR_PINATA_SECRET_KEY'
      }
    });
    
    const version = await ipfsClient.version();
    console.log('Connected to Pinata IPFS:', version);
    return ipfsClient;
  } catch (error) {
    console.error('Pinata connection error:', error);
    return null;
  }
}
```

### Option B: Using Infura IPFS

1. Sign up at https://infura.io/
2. Create an IPFS project
3. Get your Project ID and Secret
4. Update `src/ipfs.js`:

```javascript
export async function initIPFS() {
  try {
    const auth = 'Basic ' + btoa(INFURA_PROJECT_ID + ':' + INFURA_PROJECT_SECRET);
    
    ipfsClient = create({
      host: 'ipfs.infura.io',
      port: 5001,
      protocol: 'https',
      headers: {
        authorization: auth
      }
    });
    
    const version = await ipfsClient.version();
    console.log('Connected to Infura IPFS:', version);
    return ipfsClient;
  } catch (error) {
    console.error('Infura connection error:', error);
    return null;
  }
}
```

## Solution 3: Use a Backend Proxy (Most Secure)

Create a backend endpoint that handles IPFS uploads. This keeps your API keys secure.

### Backend Endpoint Example (Node.js/Express)

```javascript
app.post('/api/upload-ipfs', async (req, res) => {
  const { file } = req.body;
  // Upload to IPFS using server-side code
  // Return hash to frontend
});
```

## Quick Fix: Enable CORS Now

Run these commands (make sure IPFS daemon is running):

**Windows PowerShell:**
```powershell
# Navigate to IPFS directory
cd C:\Users\Hrishikesh Banait\code\kubo_\kubo

# Enable CORS (allows all origins - for development only)
.\ipfs config --json API.HTTPHeaders.Access-Control-Allow-Origin '["*"]'
.\ipfs config --json API.HTTPHeaders.Access-Control-Allow-Methods '["PUT", "POST", "GET"]'
```

**Linux/Mac:**
```bash
ipfs config --json API.HTTPHeaders.Access-Control-Allow-Origin '["*"]'
ipfs config --json API.HTTPHeaders.Access-Control-Allow-Methods '["PUT", "POST", "GET"]'
```

**Warning**: Using `"*"` allows all origins. For production, use specific origins.

Then restart IPFS:
```powershell
# Windows: Stop current daemon (Ctrl+C), then:
.\ipfs daemon

# Linux/Mac: Stop current daemon (Ctrl+C), then:
ipfs daemon
```

## Add IPFS to PATH (Optional - Makes it easier)

To use `ipfs` instead of `.\ipfs`, add IPFS to your Windows PATH:

1. Find your IPFS installation directory (e.g., `C:\Users\Hrishikesh Banait\code\kubo_\kubo`)
2. Copy the full path
3. Open System Properties → Environment Variables
4. Under "User variables", find "Path" and click "Edit"
5. Click "New" and paste the IPFS directory path
6. Click "OK" on all dialogs
7. Restart your terminal

Now you can use `ipfs` from anywhere!

## Verify IPFS is Working

Test your IPFS connection:
```bash
# Check if IPFS is running
curl http://localhost:5001/api/v0/version

# Should return something like:
# {"Version":"0.20.0","Commit":"","Repo":"11"}
```

## Troubleshooting

### "ipfs: command not found"
- Install IPFS: https://docs.ipfs.io/install/

### "Cannot connect to IPFS"
- Make sure `ipfs daemon` is running
- Check the port (default is 5001)

### "403 Forbidden" persists
- Make sure CORS is configured correctly
- Restart IPFS daemon after config changes
- Check IPFS logs for errors

### Still having issues?
- Try using Pinata or Infura (Solution 2) - it's easier and more reliable
- Or use a backend proxy (Solution 3) for production apps

