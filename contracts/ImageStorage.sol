// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract ImageStorage {
    // Mapping to store IPFS hashes by index
    mapping(uint256 => string) public ipfsHashes;
    
    // Mapping to store image metadata
    mapping(string => ImageInfo) public images;
    
    // Counter for total images stored
    uint256 public totalImages;
    
    // Event emitted when a new image is stored
    event ImageStored(uint256 indexed index, string indexed ipfsHash, address indexed owner, uint256 timestamp);
    
    // Structure to store image information
    struct ImageInfo {
        string ipfsHash;
        address owner;
        uint256 timestamp;
        bool exists;
    }
    
    // Store an IPFS hash
    function storeImageHash(string memory _ipfsHash) public {
        require(bytes(_ipfsHash).length > 0, "IPFS hash cannot be empty");
        require(!images[_ipfsHash].exists, "Image hash already exists");
        
        ipfsHashes[totalImages] = _ipfsHash;
        images[_ipfsHash] = ImageInfo({
            ipfsHash: _ipfsHash,
            owner: msg.sender,
            timestamp: block.timestamp,
            exists: true
        });
        
        totalImages++;
        
        emit ImageStored(totalImages - 1, _ipfsHash, msg.sender, block.timestamp);
    }
    
    // Get IPFS hash by index
    function getHashByIndex(uint256 _index) public view returns (string memory) {
        require(_index < totalImages, "Index out of bounds");
        return ipfsHashes[_index];
    }
    
    // Get image info by IPFS hash
    function getImageInfo(string memory _ipfsHash) public view returns (ImageInfo memory) {
        require(images[_ipfsHash].exists, "Image hash does not exist");
        return images[_ipfsHash];
    }
    
    // Check if hash exists
    function hashExists(string memory _ipfsHash) public view returns (bool) {
        return images[_ipfsHash].exists;
    }
}

