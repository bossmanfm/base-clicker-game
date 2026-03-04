# 🚀 Deploy Guide — ClickerGame.sol

## Step 1: Install Foundry (sekali aja)

```bash
curl -L https://foundry.paradigm.xyz | bash
foundryup
```

Verify: `forge --version`

---

## Step 2: Setup Project

```bash
git clone https://github.com/bossmanfm/base-clicker-game.git
cd base-clicker-game
forge init --no-commit
cp contracts/ClickerGame.sol src/ClickerGame.sol
```

---

## Step 3: Deploy ke Base Sepolia (TESTNET dulu — gratis!)

### 3a. Dapat testnet ETH gratis
- Buka: https://www.alchemy.com/faucets/base-sepolia
- Connect wallet → request ETH (gratis)

### 3b. Deploy

```bash
forge create src/ClickerGame.sol:ClickerGame \
  --rpc-url https://sepolia.base.org \
  --private-key YOUR_PRIVATE_KEY \
  --verify \
  --etherscan-api-key YOUR_BASESCAN_API_KEY
```

- `YOUR_PRIVATE_KEY` → export dari MetaMask (Settings → Account Details → Export Private Key)
- `YOUR_BASESCAN_API_KEY` → daftar di https://basescan.org/myapikey (gratis)

### 3c. Cek di explorer
- https://sepolia.basescan.org/address/CONTRACT_ADDRESS_HASIL_DEPLOY

---

## Step 4: Test contract di testnet

```bash
# Klik sekali (simulasi user)
cast send CONTRACT_ADDRESS "click()" \
  --rpc-url https://sepolia.base.org \
  --private-key YOUR_PRIVATE_KEY

# Cek score
cast call CONTRACT_ADDRESS "getScore(address)(uint256)" YOUR_WALLET_ADDRESS \
  --rpc-url https://sepolia.base.org

# Cek leaderboard top 10
cast call CONTRACT_ADDRESS "getTopPlayers(uint256)(address[],uint256[])" 10 \
  --rpc-url https://sepolia.base.org
```

---

## Step 5: Deploy ke Base Mainnet (setelah testnet OK)

```bash
forge create src/ClickerGame.sol:ClickerGame \
  --rpc-url https://mainnet.base.org \
  --private-key YOUR_PRIVATE_KEY \
  --verify \
  --etherscan-api-key YOUR_BASESCAN_API_KEY
```

⚠️ Butuh ~$1-5 ETH di Base mainnet untuk gas.

### Cara bridge ETH ke Base:
- https://bridge.base.org (official)
- Dari ETH mainnet → Base ~5-10 menit

---

## Step 6: Update Frontend

Setelah dapat contract address, edit file:

```
src/lib/contract.ts
```

Ganti:
```ts
export const CONTRACT_ADDRESS = "0xYOUR_CONTRACT_ADDRESS_HERE"
```

Dengan address hasil deploy.

---

## Step 7: Deploy Frontend ke Vercel (gratis)

1. Buka https://vercel.com
2. Import repo: `bossmanfm/base-clicker-game`
3. Set env variable:
   - `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` → daftar di https://cloud.walletconnect.com
4. Klik Deploy → selesai!

---

## Estimasi Biaya

| Item | Biaya |
|------|-------|
| Deploy contract (testnet) | Gratis |
| Deploy contract (mainnet) | ~$1-5 |
| Frontend (Vercel) | Gratis |
| Setiap user click | ~$0.001 (dibayar user) |

---

## Checklist Deploy

- [ ] Foundry terinstall
- [ ] Testnet ETH didapat dari faucet
- [ ] Deploy ke Base Sepolia ✓
- [ ] Test click() + getScore() + getTopPlayers() ✓
- [ ] Deploy ke Base Mainnet ✓
- [ ] Update CONTRACT_ADDRESS di frontend ✓
- [ ] Deploy frontend ke Vercel ✓
- [ ] Share link ke komunitas 🎉
