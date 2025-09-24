// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

contract MoodCanvasNFT is ERC721, Ownable {
    using Counters for Counters.Counter;
    Counters.Counter private _tokenIdCounter;

    uint256 public constant MINT_PRICE = 0.01 ether;

    event MoodMinted(address indexed to, uint256 indexed tokenId, string tokenURI);

    constructor() ERC721("MoodCanvas NFT", "MOOD") {}

    function mint(address to, string memory tokenURI) external payable returns (uint256) {
        require(msg.value >= MINT_PRICE, "Insufficient payment");

        _tokenIdCounter.increment();
        uint256 tokenId = _tokenIdCounter.current();

        _safeMint(to, tokenId);
        _setTokenURI(tokenId, tokenURI);

        emit MoodMinted(to, tokenId, tokenURI);

        // Refund excess payment
        if (msg.value > MINT_PRICE) {
            payable(msg.sender).transfer(msg.value - MINT_PRICE);
        }

        return tokenId;
    }

    function withdraw() external onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }

    function _setTokenURI(uint256 tokenId, string memory _tokenURI) internal virtual {
        // In a real implementation, you'd use ERC721URIStorage
        // For simplicity, we'll store in a mapping
        _tokenURIs[tokenId] = _tokenURI;
    }

    function tokenURI(uint256 tokenId) public view virtual override returns (string memory) {
        require(_exists(tokenId), "ERC721Metadata: URI query for nonexistent token");
        return _tokenURIs[tokenId];
    }

    mapping(uint256 => string) private _tokenURIs;
}

