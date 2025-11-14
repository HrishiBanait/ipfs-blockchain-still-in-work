// Blockchain integration using ethers.js
import { ethers } from 'ethers';

let provider = null;
let signer = null;
let contract = null;

// Contract ABI (Application Binary Interface)
const CONTRACT_ABI = [
  "function storeImageHash(string memory _ipfsHash) public",
  "function getHashByIndex(uint256 _index) public view returns (string memory)",
  "function getImageInfo(string memory _ipfsHash) public view returns (tuple(string ipfsHash, address owner, uint256 timestamp, bool exists))",
  "function hashExists(string memory _ipfsHash) public view returns (bool)",
  "function totalImages() public view returns (uint256)",
  "event ImageStored(uint256 indexed index, string indexed ipfsHash, address indexed owner, uint256 timestamp)"
];

// Contract address will be set after deployment
let CONTRACT_ADDRESS = null;

export function setContractAddress(address) {
  CONTRACT_ADDRESS = address;
}

export function getContractAddress() {
  return CONTRACT_ADDRESS;
}

export async function connectWallet() {
  try {
    // Check if MetaMask is installed
    if (typeof window.ethereum === 'undefined') {
      throw new Error('MetaMask is not installed. Please install MetaMask extension to continue.');
    }
    
    console.log('Requesting account access from MetaMask...');
    // Request account access
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    
    if (!accounts || accounts.length === 0) {
      throw new Error('No accounts found. Please unlock MetaMask and try again.');
    }
    
    console.log('Accounts received:', accounts);
    
    // Connect to Ganache or MetaMask network
    // Ganache typically runs on http://127.0.0.1:7545
    provider = new ethers.BrowserProvider(window.ethereum);
    
    // Get signer
    signer = await provider.getSigner();
    const address = await signer.getAddress();
    
    console.log('Connected to wallet:', address);
    return { provider, signer, address };
  } catch (error) {
    console.error('Error connecting wallet:', error);
    
    // Provide more helpful error messages
    if (error.code === 4001) {
      throw new Error('User rejected the connection request. Please approve the connection in MetaMask.');
    } else if (error.code === -32002) {
      throw new Error('Connection request already pending. Please check MetaMask.');
    } else {
      throw error;
    }
  }
}

export async function connectToGanache() {
  try {
    // Connect directly to Ganache
    const ganacheUrl = 'http://127.0.0.1:7545';
    provider = new ethers.JsonRpcProvider(ganacheUrl);
    
    // For Ganache, you can use a private key from Ganache accounts
    // In production, use MetaMask or another secure wallet
    const privateKey = prompt('Enter your private key from Ganache (or use MetaMask):');
    
    if (privateKey) {
      signer = new ethers.Wallet(privateKey, provider);
      const address = await signer.getAddress();
      console.log('Connected to Ganache:', address);
      return { provider, signer, address };
    } else {
      // Fallback to MetaMask
      return await connectWallet();
    }
  } catch (error) {
    console.error('Error connecting to Ganache:', error);
    // Fallback to MetaMask
    return await connectWallet();
  }
}

export function getContract() {
  if (!CONTRACT_ADDRESS) {
    throw new Error('Contract address not set. Please deploy the contract first.');
  }
  
  if (!signer) {
    throw new Error('Wallet not connected. Please connect your wallet first.');
  }
  
  if (!contract) {
    contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  }
  
  return contract;
}

export async function storeHashOnBlockchain(ipfsHash) {
  try {
    const contract = getContract();
    
    // Estimate gas
    const gasEstimate = await contract.storeImageHash.estimateGas(ipfsHash);
    
    // Store hash on blockchain
    const tx = await contract.storeImageHash(ipfsHash, {
      gasLimit: gasEstimate
    });
    
    console.log('Transaction sent:', tx.hash);
    
    // Wait for transaction to be mined
    const receipt = await tx.wait();
    console.log('Transaction confirmed:', receipt);
    
    return {
      txHash: tx.hash,
      receipt: receipt
    };
  } catch (error) {
    console.error('Error storing hash on blockchain:', error);
    throw error;
  }
}

export async function getHashFromBlockchain(index) {
  try {
    const contract = getContract();
    const hash = await contract.getHashByIndex(index);
    return hash;
  } catch (error) {
    console.error('Error getting hash from blockchain:', error);
    throw error;
  }
}

export async function getImageInfo(hash) {
  try {
    const contract = getContract();
    const info = await contract.getImageInfo(hash);
    return {
      ipfsHash: info.ipfsHash,
      owner: info.owner,
      timestamp: new Date(Number(info.timestamp) * 1000),
      exists: info.exists
    };
  } catch (error) {
    console.error('Error getting image info:', error);
    throw error;
  }
}

export async function checkHashExists(hash) {
  try {
    const contract = getContract();
    const exists = await contract.hashExists(hash);
    return exists;
  } catch (error) {
    console.error('Error checking hash existence:', error);
    throw error;
  }
}

export async function getTotalImages() {
  try {
    const contract = getContract();
    const total = await contract.totalImages();
    return Number(total);
  } catch (error) {
    console.error('Error getting total images:', error);
    throw error;
  }
}

export async function listenToEvents(callback) {
  try {
    const contract = getContract();
    
    contract.on('ImageStored', (index, ipfsHash, owner, timestamp, event) => {
      callback({
        index: Number(index),
        ipfsHash,
        owner,
        timestamp: new Date(Number(timestamp) * 1000),
        event
      });
    });
  } catch (error) {
    console.error('Error listening to events:', error);
    throw error;
  }
}

