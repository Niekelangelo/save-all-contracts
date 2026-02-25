import { NetworksObject } from "./types";

const V2_BASE = "https://api.etherscan.io/v2/api";

const v2Endpoint = (chainId: number, contractAddress: string) =>
  `${V2_BASE}?chainid=${chainId}&module=contract&action=getsourcecode&address=${contractAddress}&apikey=${process.env.APIKEY_ETHERSCAN}`;

export const NETWORKS: NetworksObject = {
  ethmain: {
    label: "Ethereum Mainnet",
    url: "https://etherscan.io",
    apiKey: process.env.APIKEY_ETHERSCAN as string,
    endpoint: (contractAddress: string) => v2Endpoint(1, contractAddress),
    section: "Ethereum",
  },
  sepolia: {
    label: "Sepolia Testnet",
    url: "https://sepolia.etherscan.io",
    apiKey: process.env.APIKEY_ETHERSCAN as string,
    endpoint: (contractAddress: string) => v2Endpoint(11155111, contractAddress),
    section: "Ethereum",
  },
  polygon: {
    label: "Polygon Mainnet",
    url: "https://polygonscan.com",
    apiKey: process.env.APIKEY_ETHERSCAN as string,
    endpoint: (contractAddress: string) => v2Endpoint(137, contractAddress),
    section: "Polygon",
  },
  polygonTestAmoy: {
    label: "Polygon Amoy Testnet",
    url: "https://amoy.polygonscan.com",
    apiKey: process.env.APIKEY_ETHERSCAN as string,
    endpoint: (contractAddress: string) => v2Endpoint(80002, contractAddress),
    section: "Polygon",
  },
  optimistic: {
    label: "OP Mainnet",
    url: "https://optimistic.etherscan.io",
    apiKey: process.env.APIKEY_ETHERSCAN as string,
    endpoint: (contractAddress: string) => v2Endpoint(10, contractAddress),
    section: "Optimism",
  },
  "optimistic sepolia": {
    label: "OP Sepolia Testnet",
    url: "https://sepolia-optimism.etherscan.io",
    apiKey: process.env.APIKEY_ETHERSCAN as string,
    endpoint: (contractAddress: string) =>
      v2Endpoint(11155420, contractAddress),
    section: "Optimism",
  },
  "arbitrum one": {
    label: "Arbitrum One Mainnet",
    url: "https://arbiscan.io",
    apiKey: process.env.APIKEY_ETHERSCAN as string,
    endpoint: (contractAddress: string) => v2Endpoint(42161, contractAddress),
    section: "Arbitrum",
  },
  "arbitrum sepolia": {
    label: "Arbitrum Sepolia Testnet",
    url: "https://sepolia.arbiscan.io",
    apiKey: process.env.APIKEY_ETHERSCAN as string,
    endpoint: (contractAddress: string) => v2Endpoint(421614, contractAddress),
    section: "Arbitrum",
  },
  bsc: {
    label: "BNB Smart Chain Mainnet",
    url: "https://bscscan.com",
    apiKey: process.env.APIKEY_ETHERSCAN as string,
    endpoint: (contractAddress: string) => v2Endpoint(56, contractAddress),
    section: "BNB Smart Chain",
  },
  bscTest: {
    label: "BNB Smart Chain Testnet",
    url: "https://testnet.bscscan.com",
    apiKey: process.env.APIKEY_ETHERSCAN as string,
    endpoint: (contractAddress: string) => v2Endpoint(97, contractAddress),
    section: "BNB Smart Chain",
  },
  base: {
    label: "Base Mainnet",
    url: "https://basescan.org",
    apiKey: process.env.APIKEY_ETHERSCAN as string,
    endpoint: (contractAddress: string) => v2Endpoint(8453, contractAddress),
    section: "Base",
  },
  baseSepolia: {
    label: "Base Sepolia Testnet",
    url: "https://sepolia.basescan.org",
    apiKey: process.env.APIKEY_ETHERSCAN as string,
    endpoint: (contractAddress: string) => v2Endpoint(84532, contractAddress),
    section: "Base",
  },
  linea: {
    label: "Linea Mainnet",
    url: "https://lineascan.build",
    apiKey: process.env.APIKEY_ETHERSCAN as string,
    endpoint: (contractAddress: string) => v2Endpoint(59144, contractAddress),
    section: "Linea",
  },
  avalanche: {
    label: "Avalanche C-Chain",
    url: "https://snowscan.xyz",
    apiKey: process.env.APIKEY_ETHERSCAN as string,
    endpoint: (contractAddress: string) => v2Endpoint(43114, contractAddress),
    section: "Avalanche",
  },
  scroll: {
    label: "Scroll Mainnet",
    url: "https://scrollscan.com",
    apiKey: process.env.APIKEY_ETHERSCAN as string,
    endpoint: (contractAddress: string) => v2Endpoint(534352, contractAddress),
    section: "Scroll",
  },
  blast: {
    label: "Blast Mainnet",
    url: "https://blastscan.io",
    apiKey: process.env.APIKEY_ETHERSCAN as string,
    endpoint: (contractAddress: string) => v2Endpoint(81457, contractAddress),
    section: "Blast",
  },
  sonic: {
    label: "Sonic Mainnet",
    url: "https://sonicscan.org",
    apiKey: process.env.APIKEY_ETHERSCAN as string,
    endpoint: (contractAddress: string) => v2Endpoint(146, contractAddress),
    section: "Sonic",
  },
};
