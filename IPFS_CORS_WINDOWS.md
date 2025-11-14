# Quick CORS Setup for Windows

## If IPFS is NOT in your PATH

### Step 1: Navigate to IPFS Directory
```powershell
cd C:\Users\Hrishikesh Banait\code\kubo_\kubo
```

### Step 2: Enable CORS
```powershell
.\ipfs config --json API.HTTPHeaders.Access-Control-Allow-Origin '["*"]'
.\ipfs config --json API.HTTPHeaders.Access-Control-Allow-Methods '["PUT", "POST", "GET"]'
```

### Step 3: Restart IPFS Daemon
1. Stop current daemon (Ctrl+C in the terminal running `.\ipfs daemon`)
2. Start it again:
```powershell
.\ipfs daemon
```

## Copy-Paste Ready Commands

If you're in the IPFS directory, just run:

```powershell
.\ipfs config --json API.HTTPHeaders.Access-Control-Allow-Origin '["*"]'
.\ipfs config --json API.HTTPHeaders.Access-Control-Allow-Methods '["PUT", "POST", "GET"]'
```

Then restart the daemon.

## Verify It Worked

After restarting IPFS, try uploading an image in your app. The 403 error should be gone!

## Add IPFS to PATH (Optional)

To use `ipfs` instead of `.\ipfs` everywhere:

1. Press `Win + R`, type `sysdm.cpl`, press Enter
2. Click "Environment Variables"
3. Under "User variables", select "Path" → "Edit"
4. Click "New" → Paste: `C:\Users\Hrishikesh Banait\code\kubo_\kubo`
5. Click "OK" on all dialogs
6. Restart your terminal

Now you can use `ipfs` from any directory!

