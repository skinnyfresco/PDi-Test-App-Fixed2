# PDi Test App Fixed2 (Ultra-Stable)

Minimal Next.js app for Base Mini App testing that **just works**:
- No fragile web3 UI libraries (avoids peer/export issues).
- Node pinned to **20.18.0**.
- Connect Wallet + Sign Message via `window.ethereum` (works with MetaMask / Coinbase Wallet).

## Local (optional)
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Netlify
1) Push to a new GitHub repo.
2) Netlify → Add new site → Import from Git → select the repo.
3) Build command: `npm run build` • Publish: `.next`
4) Site settings → Environment variables:
   - `NODE_VERSION = 20.18.0`
5) Deploys → Trigger deploy → Clear cache and deploy site.
6) Open the site → Connect Wallet → switch to Base Sepolia → Sign Test Message.
