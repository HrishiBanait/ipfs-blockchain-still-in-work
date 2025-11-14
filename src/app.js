// Main application logic
let connectWallet, connectToGanache, setContractAddress, getContractAddress, storeHashOnBlockchain, getHashFromBlockchain, getImageInfo, getTotalImages;
let uploadToIPFS, retrieveFromIPFS, getIPFSGatewayURL, initIPFS;

// Import modules with error handling
async function loadModules() {
    try {
        console.log('Loading blockchain module...');
        const blockchainModule = await import('./blockchain.js');
        connectWallet = blockchainModule.connectWallet;
        connectToGanache = blockchainModule.connectToGanache;
        setContractAddress = blockchainModule.setContractAddress;
        getContractAddress = blockchainModule.getContractAddress;
        storeHashOnBlockchain = blockchainModule.storeHashOnBlockchain;
        getHashFromBlockchain = blockchainModule.getHashFromBlockchain;
        getImageInfo = blockchainModule.getImageInfo;
        getTotalImages = blockchainModule.getTotalImages;
        console.log('✓ Blockchain module loaded');
    } catch (error) {
        console.error('Failed to load blockchain module:', error);
        throw error;
    }
    
    try {
        console.log('Loading IPFS module...');
        const ipfsModule = await import('./ipfs.js');
        uploadToIPFS = ipfsModule.uploadToIPFS;
        retrieveFromIPFS = ipfsModule.retrieveFromIPFS;
        getIPFSGatewayURL = ipfsModule.getIPFSGatewayURL;
        initIPFS = ipfsModule.initIPFS;
        console.log('✓ IPFS module loaded');
    } catch (error) {
        console.error('Failed to load IPFS module:', error);
        // IPFS is optional, so we'll continue
    }
}

// DOM elements - get them when DOM is ready
let connectWalletBtn, walletStatus, walletAddress, contractAddressInput, setContractBtn, contractStatus;
let imageInput, uploadArea, previewContainer, imagePreview, uploadBtn, uploadStatus;
let hashInput, retrieveBtn, retrievedContainer, retrievedImage, retrieveStatus;
let infoHash, infoOwner, infoTimestamp, refreshBtn, imagesList;

// Get DOM elements
function getDOMElements() {
    connectWalletBtn = document.getElementById('connect-wallet-btn');
    walletStatus = document.getElementById('wallet-status');
    walletAddress = document.getElementById('wallet-address');
    contractAddressInput = document.getElementById('contract-address-input');
    setContractBtn = document.getElementById('set-contract-btn');
    contractStatus = document.getElementById('contract-status');
    imageInput = document.getElementById('image-input');
    uploadArea = document.getElementById('upload-area');
    previewContainer = document.getElementById('preview-container');
    imagePreview = document.getElementById('image-preview');
    uploadBtn = document.getElementById('upload-btn');
    uploadStatus = document.getElementById('upload-status');
    hashInput = document.getElementById('hash-input');
    retrieveBtn = document.getElementById('retrieve-btn');
    retrievedContainer = document.getElementById('retrieved-container');
    retrievedImage = document.getElementById('retrieved-image');
    retrieveStatus = document.getElementById('retrieve-status');
    infoHash = document.getElementById('info-hash');
    infoOwner = document.getElementById('info-owner');
    infoTimestamp = document.getElementById('info-timestamp');
    refreshBtn = document.getElementById('refresh-btn');
    imagesList = document.getElementById('images-list');
}

let currentFile = null;

// Initialize
async function init() {
    console.log('=== INIT STARTING ===');
    try {
        // Load modules first
        await loadModules();
        
        // Get DOM elements
        getDOMElements();
        console.log('DOM elements retrieved');
        
        // Ensure DOM elements are available
        if (!connectWalletBtn) {
            console.error('Connect wallet button not found. DOM may not be ready.');
            setTimeout(init, 100);
            return;
        }
        
        console.log('DOM elements loaded, initializing app...');
        
        // Initialize IPFS (don't fail if it's not available)
        if (initIPFS) {
            try {
                await initIPFS();
                console.log('IPFS initialized');
            } catch (ipfsError) {
                console.warn('IPFS initialization failed (this is okay if IPFS is not running):', ipfsError);
            }
        }
        
        loadContractAddress();
        setupEventListeners();
        console.log('=== APPLICATION INITIALIZED SUCCESSFULLY ===');
        
        // Show a test message
        if (walletStatus) {
            walletStatus.textContent = 'Ready - Click Connect Wallet';
        }
    } catch (error) {
        console.error('=== INITIALIZATION ERROR ===', error);
        console.error('Error stack:', error.stack);
        alert('Error initializing application. Check console (F12) for details. Error: ' + error.message);
        if (uploadStatus) {
            showStatus(uploadStatus, 'Error initializing application. Check console for details.', 'error');
        }
    }
}

function setupEventListeners() {
    console.log('=== SETTING UP EVENT LISTENERS ===');
    
    // Check if elements exist
    if (!connectWalletBtn) {
        console.error('Connect wallet button not found!');
        alert('Error: Connect wallet button not found!');
        return;
    }
    
    // Wallet connection
    connectWalletBtn.addEventListener('click', (e) => {
        console.log('Connect wallet button clicked!');
        e.preventDefault();
        handleConnectWallet();
    });
    console.log('✓ Connect wallet listener attached');
    
    // Contract setup
    if (setContractBtn) {
        setContractBtn.addEventListener('click', (e) => {
            console.log('Set contract button clicked!');
            e.preventDefault();
            handleSetContract();
        });
        console.log('✓ Set contract listener attached');
    }
    
    // File upload
    if (uploadArea && imageInput) {
        uploadArea.addEventListener('click', () => {
            console.log('Upload area clicked');
            imageInput.click();
        });
        uploadArea.addEventListener('dragover', handleDragOver);
        uploadArea.addEventListener('drop', handleDrop);
        imageInput.addEventListener('change', handleFileSelect);
        console.log('✓ Upload listeners attached');
    }
    
    if (uploadBtn) {
        uploadBtn.addEventListener('click', (e) => {
            console.log('Upload button clicked!');
            e.preventDefault();
            handleUpload();
        });
        console.log('✓ Upload button listener attached');
    }
    
    // Retrieve
    if (retrieveBtn) {
        retrieveBtn.addEventListener('click', (e) => {
            console.log('Retrieve button clicked!');
            e.preventDefault();
            handleRetrieve();
        });
        console.log('✓ Retrieve listener attached');
    }
    
    // Refresh
    if (refreshBtn) {
        refreshBtn.addEventListener('click', (e) => {
            console.log('Refresh button clicked!');
            e.preventDefault();
            handleRefresh();
        });
        console.log('✓ Refresh listener attached');
    }
    
    console.log('=== ALL EVENT LISTENERS ATTACHED ===');
}

async function handleConnectWallet() {
    console.log('=== HANDLE CONNECT WALLET CALLED ===');
    try {
        if (!connectWalletBtn) {
            throw new Error('Connect wallet button not found');
        }
        
        connectWalletBtn.disabled = true;
        connectWalletBtn.textContent = 'Connecting...';
        
        console.log('Checking for MetaMask...');
        if (typeof window.ethereum === 'undefined') {
            throw new Error('MetaMask is not installed. Please install MetaMask extension to continue.');
        }
        
        console.log('MetaMask found, requesting connection...');
        if (!connectWallet) {
            throw new Error('Blockchain module not loaded. Please refresh the page.');
        }
        const { address } = await connectWallet();
        
        console.log('Wallet connected:', address);
        if (walletStatus) walletStatus.textContent = 'Connected';
        if (walletAddress) walletAddress.textContent = `Address: ${address}`;
        connectWalletBtn.textContent = 'Connected';
        connectWalletBtn.disabled = true;
        if (uploadStatus) {
            showStatus(uploadStatus, `Wallet connected: ${address}`, 'success');
        }
    } catch (error) {
        console.error('=== WALLET CONNECTION ERROR ===', error);
        const errorMsg = error.message || 'Failed to connect wallet. Make sure MetaMask is installed and unlocked.';
        alert('Wallet connection error: ' + errorMsg);
        if (uploadStatus) {
            showStatus(uploadStatus, `Error: ${errorMsg}`, 'error');
        }
        connectWalletBtn.disabled = false;
        connectWalletBtn.textContent = 'Connect Wallet';
    }
}

function handleSetContract() {
    const address = contractAddressInput.value.trim();
    if (!address) {
        showStatus(contractStatus, 'Please enter a contract address', 'error');
        return;
    }
    
    setContractAddress(address);
    localStorage.setItem('contractAddress', address);
    contractStatus.textContent = `Contract set: ${address}`;
    showStatus(contractStatus, 'Contract address saved!', 'success');
}

function loadContractAddress() {
    const savedAddress = localStorage.getItem('contractAddress');
    if (savedAddress) {
        contractAddressInput.value = savedAddress;
        setContractAddress(savedAddress);
        contractStatus.textContent = `Contract: ${savedAddress}`;
    }
}

function handleDragOver(e) {
    e.preventDefault();
    uploadArea.style.background = '#f0f4ff';
}

function handleDrop(e) {
    e.preventDefault();
    uploadArea.style.background = 'white';
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
}

function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        handleFile(file);
    }
}

function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        showStatus(uploadStatus, 'Please select an image file', 'error');
        return;
    }
    
    currentFile = file;
    const reader = new FileReader();
    reader.onload = (e) => {
        imagePreview.src = e.target.result;
        previewContainer.style.display = 'block';
        uploadStatus.textContent = '';
    };
    reader.readAsDataURL(file);
}

async function handleUpload() {
    if (!currentFile) {
        showStatus(uploadStatus, 'Please select an image first', 'error');
        return;
    }
    
    if (!getContractAddress()) {
        showStatus(uploadStatus, 'Please set contract address first', 'error');
        return;
    }
    
    try {
        uploadBtn.disabled = true;
        uploadBtn.textContent = 'Uploading...';
        
        // Step 1: Upload to IPFS
        showStatus(uploadStatus, 'Uploading to IPFS...', 'info');
        const ipfsHash = await uploadToIPFS(currentFile);
        showStatus(uploadStatus, `IPFS Hash: ${ipfsHash}`, 'success');
        
        // Step 2: Store hash on blockchain
        showStatus(uploadStatus, 'Storing hash on blockchain...', 'info');
        const tx = await storeHashOnBlockchain(ipfsHash);
        showStatus(uploadStatus, `Success! Transaction: ${tx.txHash}`, 'success');
        
        // Clear preview
        currentFile = null;
        previewContainer.style.display = 'none';
        imageInput.value = '';
        
        // Refresh images list
        await handleRefresh();
        
    } catch (error) {
        showStatus(uploadStatus, `Error: ${error.message}`, 'error');
        console.error('Upload error:', error);
    } finally {
        uploadBtn.disabled = false;
        uploadBtn.textContent = 'Upload to IPFS & Store on Blockchain';
    }
}

async function handleRetrieve() {
    const input = hashInput.value.trim();
    if (!input) {
        showStatus(retrieveStatus, 'Please enter a hash or index', 'error');
        return;
    }
    
    if (!getContractAddress()) {
        showStatus(retrieveStatus, 'Please set contract address first', 'error');
        return;
    }
    
    try {
        retrieveBtn.disabled = true;
        retrieveBtn.textContent = 'Retrieving...';
        
        let ipfsHash = input;
        
        // Check if input is a number (index)
        if (!isNaN(input)) {
            showStatus(retrieveStatus, 'Fetching hash from blockchain...', 'info');
            ipfsHash = await getHashFromBlockchain(parseInt(input));
        }
        
        // Get image info from blockchain
        showStatus(retrieveStatus, 'Fetching image info...', 'info');
        const imageInfo = await getImageInfo(ipfsHash);
        
        // Retrieve image from IPFS
        showStatus(retrieveStatus, 'Retrieving image from IPFS...', 'info');
        const imageBlob = await retrieveFromIPFS(ipfsHash);
        const imageUrl = URL.createObjectURL(imageBlob);
        
        retrievedImage.src = imageUrl;
        infoHash.textContent = imageInfo.ipfsHash;
        infoOwner.textContent = imageInfo.owner;
        infoTimestamp.textContent = imageInfo.timestamp.toLocaleString();
        
        retrievedContainer.style.display = 'block';
        showStatus(retrieveStatus, 'Image retrieved successfully!', 'success');
        
    } catch (error) {
        showStatus(retrieveStatus, `Error: ${error.message}`, 'error');
        console.error('Retrieve error:', error);
        retrievedContainer.style.display = 'none';
    } finally {
        retrieveBtn.disabled = false;
        retrieveBtn.textContent = 'Retrieve Image';
    }
}

async function handleRefresh() {
    if (!getContractAddress()) {
        return;
    }
    
    try {
        const total = await getTotalImages();
        imagesList.innerHTML = '';
        
        if (total === 0) {
            imagesList.innerHTML = '<p>No images stored yet.</p>';
            return;
        }
        
        for (let i = 0; i < total; i++) {
            try {
                const hash = await getHashFromBlockchain(i);
                const imageInfo = await getImageInfo(hash);
                
                const card = document.createElement('div');
                card.className = 'image-card';
                
                // Try to load image
                const imageUrl = getIPFSGatewayURL(hash);
                card.innerHTML = `
                    <img src="${imageUrl}" alt="Image ${i}" onerror="this.style.display='none'">
                    <p><strong>Index:</strong> ${i}</p>
                    <p class="hash"><strong>Hash:</strong> ${hash}</p>
                    <p><strong>Owner:</strong> ${imageInfo.owner.substring(0, 10)}...</p>
                `;
                
                // Make card clickable to retrieve
                card.style.cursor = 'pointer';
                card.addEventListener('click', () => {
                    hashInput.value = hash;
                    handleRetrieve();
                });
                
                imagesList.appendChild(card);
            } catch (error) {
                console.error(`Error loading image ${i}:`, error);
            }
        }
    } catch (error) {
        console.error('Error refreshing images:', error);
    }
}

function showStatus(element, message, type) {
    element.textContent = message;
    element.className = `status-message ${type}`;
    setTimeout(() => {
        if (element.textContent === message) {
            element.textContent = '';
            element.className = 'status-message';
        }
    }, 5000);
}

// Initialize on load - ensure DOM is ready
console.log('Script loaded, document readyState:', document.readyState);

// Add a simple test to verify JavaScript is working
window.testApp = function() {
    console.log('Test function called - JavaScript is working!');
    alert('JavaScript is working!');
    return true;
};

if (document.readyState === 'loading') {
    console.log('Waiting for DOMContentLoaded...');
    document.addEventListener('DOMContentLoaded', () => {
        console.log('DOMContentLoaded fired');
        init();
    });
} else {
    // DOM is already ready
    console.log('DOM already ready, initializing immediately...');
    // Small delay to ensure everything is loaded
    setTimeout(init, 100);
}

// Also try on window load as backup
window.addEventListener('load', () => {
    console.log('Window load event fired');
    // Only re-init if init hasn't been called yet
    if (!window.appInitialized) {
        window.appInitialized = true;
        init();
    }
});

