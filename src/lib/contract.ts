// src/lib/contract.ts
import { type Address } from 'viem'

// Replace with your deployed contract address on Base
export const CONTRACT_ADDRESS: Address = '0x0000000000000000000000000000000000000000'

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
