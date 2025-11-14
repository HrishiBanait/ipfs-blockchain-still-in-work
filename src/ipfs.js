// IPFS integration using ipfs-http-client
import { create } from 'ipfs-http-client';

// IPFS client instance
let ipfsClient = null;

export async function initIPFS() {
  try {
    // Try to connect to local IPFS node first
    ipfsClient = create({
      host: 'localhost',
      port: 5001,
      protocol: 'http',
      // Add headers to help with CORS if needed
      headers: {}
    });
    
    // Test connection
    const version = await ipfsClient.version();
    console.log('Connected to local IPFS node:', version);
    return ipfsClient;
  } catch (error) {
    console.warn('Local IPFS node not found or connection failed:', error.message);
    console.warn('Please start a local IPFS node with: ipfs daemon');
    console.warn('Make sure CORS is enabled (see IPFS_SETUP.md)');
    console.warn('Or configure IPFS service credentials in src/ipfs.js');
    // Return null - user will need to configure IPFS
    return null;
  }
}

export async function uploadToIPFS(file) {
  try {
    if (!ipfsClient) {
      ipfsClient = await initIPFS();
    }
    
    if (!ipfsClient) {
      throw new Error('IPFS client not available. Please start a local IPFS node or configure IPFS service.');
    }
    
    // Convert file to Uint8Array (browser-compatible)
    // IPFS client can accept File, Blob, or Uint8Array
    let dataToAdd;
    
    // Try to use the file directly first (some IPFS clients support this)
    if (file instanceof File || file instanceof Blob) {
      const fileBuffer = await file.arrayBuffer();
      dataToAdd = new Uint8Array(fileBuffer);
    } else {
      dataToAdd = file;
    }
    
    // Add to IPFS
    const result = await ipfsClient.add(dataToAdd, {
      pin: true
    });
    
    const ipfsHash = result.path || result.cid?.toString();
    console.log('File uploaded to IPFS:', ipfsHash);
    
    return ipfsHash;
  } catch (error) {
    console.error('Error uploading to IPFS:', error);
    throw error;
  }
}

export function getIPFSGatewayURL(hash) {
  // Use public IPFS gateways to retrieve files
  const gateways = [
    `https://ipfs.io/ipfs/${hash}`,
    `https://gateway.pinata.cloud/ipfs/${hash}`,
    `https://cloudflare-ipfs.com/ipfs/${hash}`
  ];
  
  return gateways[0]; // Return primary gateway
}

export async function retrieveFromIPFS(hash) {
  try {
    const url = getIPFSGatewayURL(hash);
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Failed to retrieve file from IPFS: ${response.statusText}`);
    }
    
    const blob = await response.blob();
    return blob;
  } catch (error) {
    console.error('Error retrieving from IPFS:', error);
    throw error;
  }
}

