// src/lib/contract.ts
import { type Address } from 'viem'

// Replace with your deployed contract address on Base
export const CONTRACT_ADDRESS: Address = '0x1e0344A3Da901596F8f36A509E005d4BE6f9d3BD'

export const CONTRACT_ABI = [
  {
    name: 'click',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [],
    outputs: [],
  },
  {
    name: 'getScore',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'player', type: 'address' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'getTopPlayers',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'limit', type: 'uint256' }],
    outputs: [
      { name: 'players', type: 'address[]' },
      { name: 'scores', type: 'uint256[]' },
    ],
  },
] as const
