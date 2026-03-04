# Base Clicker Game 🎮

On-chain clicker game on Base (chainId: 8453).

## Stack
- **Next.js 14** (App Router)
- **Tailwind CSS**
- **wagmi v2** + **viem**
- **RainbowKit v2**
- **@tanstack/react-query v5**

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env.local
# → Set NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID (get from https://cloud.walletconnect.com)

# 3. Set contract address
# Edit src/lib/contract.ts → CONTRACT_ADDRESS

# 4. Run dev server
npm run dev
```

## Contract ABI (placeholder)

```
click()                              → sends a click, increments score
getScore(address) → uint256          → returns player score
getTopPlayers(uint256) → (address[], uint256[])  → top N players
```

Deploy your own or replace `CONTRACT_ADDRESS` + `CONTRACT_ABI` in `src/lib/contract.ts`.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout + Providers
│   ├── page.tsx          # Main game page
│   └── globals.css       # Global styles + grid bg
├── components/
│   ├── Providers.tsx     # WagmiProvider + RainbowKit + ReactQuery
│   ├── ClickButton.tsx   # Big animated click button
│   ├── ScoreDisplay.tsx  # User score display
│   └── Leaderboard.tsx   # Top 10 players table
├── hooks/
│   └── useClickerGame.ts # All contract interactions (read + write)
└── lib/
    ├── wagmi.ts           # Wagmi config (Base only)
    └── contract.ts        # ABI + address
```
