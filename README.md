# StellarMart

A digital marketplace built on the Stellar blockchain. Buy eBooks, music, study notes, and design templates — paying with XLM directly from your browser wallet, no middlemen involved.

The Stellar SDK handles transaction building, Freighter handles signing, and Horizon handles submission. The app itself never touches a private key.

> **Note:** This project runs entirely on the Stellar **Testnet**. No real funds are involved.

---

## What it does

- Connect your Freighter wallet and see your live XLM balance pulled from Horizon.
- Browse products across four categories: eBooks, Music, Study Notes, and Templates.
- Filter by category or search by name in real time.
- Click buy, review the price, and confirm — Freighter pops up for your signature.
- A 4-step modal walks you through building → signing → submitting → confirming the transaction.
- Once confirmed, the download button unlocks. Your purchase history persists across page refreshes via `localStorage`.
- Need test funds? There's a built-in Friendbot faucet link so you can top up instantly.
- Every transaction links out to Stellar Expert so you can verify it on-chain.

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.js               # Top nav with wallet connect button
│   ├── HeroSection.js          # Landing banner
│   ├── SearchBar.js            # Real-time product search
│   ├── CategoryFilter.js       # Category pill filters
│   ├── ProductGrid.js          # Product listing layout
│   ├── ProductCard.js          # Individual product card with buy/download
│   ├── ProductDetailModal.js   # Product details overlay
│   ├── TransactionModal.js     # 4-step purchase flow modal
│   ├── ConnectWalletButton.js  # Wallet connection + balance display
│   ├── DownloadButton.js       # Unlockable download after purchase
│   └── Footer.js
├── context/
│   ├── WalletContext.js        # Freighter connection state
│   └── PurchaseContext.js      # Purchase records + localStorage sync
├── data/
│   ├── products.js             # Product catalog data
│   └── constants.js            # Network config, wallet address
├── pages/
│   ├── StorePage.js            # Main marketplace page
│   └── PurchasesPage.js        # User's purchase history
├── services/
│   └── stellar.js              # Horizon queries + transaction helpers
├── App.js
└── index.css
```

---

## Tech Stack

| What | How |
|---|---|
| UI framework | React 19 |
| Styling | Tailwind CSS v3 |
| Blockchain | Stellar Testnet via Horizon API |
| Stellar SDK | `@stellar/stellar-sdk` v16 |
| Wallet | `@stellar/freighter-api` v6 |
| Icons | Lucide React |
| Toasts | React Hot Toast |

---

## Running Locally

### What you need first

- **Node.js v18 or higher** — [nodejs.org](https://nodejs.org/)
- **Freighter wallet extension** — [freighter.app](https://freighter.app/) — install it in Chrome or Brave
- Freighter must be set to **Testnet**: open the extension → Settings → Network → select Testnet

### Steps

**1. Clone the repo**

```bash
git clone https://github.com/YOUR_USERNAME/stellar-project.git
cd stellar-project
```

**2. Install dependencies**

```bash
npm install
```

**3. Start the dev server**

```bash
npm start
```

The app runs at **`https://localhost:3000`**.

> **Browser warning:** The dev server uses a self-signed HTTPS certificate — HTTPS is required for the Freighter wallet API to function. Your browser will show a security warning on first load. Click **Advanced** → **Proceed to localhost (unsafe)** to get past it. This is expected behavior and completely harmless in a local dev environment.

**4. Fund your test wallet**

Once the app opens and you've connected Freighter, use the Friendbot link in the wallet panel to load your testnet account with free XLM. You need a small balance to cover product prices and the transaction fee (fees are fractions of a cent on testnet).

---

## Screenshots

A full walkthrough of the app — from landing to verified purchase.

---

### Hero Section

![StellarMart landing page](public/ss/landing.png)

---

### Step 1 — Connect your wallet

Click the **Connect Wallet** button in the top-right corner to link your Freighter extension.

![Connect wallet button](public/ss/ss1.png)

---

### Step 2 — Fund your wallet with Friendbot

No testnet XLM? Use the built-in Friendbot faucet directly from the UI to top up your account instantly.

![Fund wallet with Friendbot](public/ss/ss2.png)

---

### Step 3 — Check your balance

Once connected, your live XLM balance is pulled from Horizon and displayed in the wallet panel.

![Check balance](public/ss/ss3.png)

---

### Step 4 — Browse the catalog and buy with XLM

Browse products across categories. Each card shows the price in XLM. Hit **Buy** to start the purchase flow.

![Product catalog with buy button](public/ss/ss4.png)

---

### Step 5 — Wallet connection prompt

If your wallet isn't connected yet, clicking **Buy** will prompt you to connect it first.

![Connect wallet on buy](public/ss/ss5.png)

---

### Step 6 — Waiting for your approval

The transaction is built and sent to Freighter. The modal waits while you review and approve the payment in the extension.

![Waiting for Freighter approval](public/ss/ss6.png)

---

### Step 7 — Payment success or failure

The modal updates to show whether your payment was confirmed on-chain or encountered an error.

![Payment success or failure state](public/ss/ss7.png)

---

### Step 8 — Download unlocked

After a successful payment, the **Download** button activates immediately.

![Download unlocked after purchase](public/ss/ss8.png)

---

### Step 9 — My Purchases

All your confirmed purchases are listed in the **My Purchases** section, persisted across sessions via `localStorage`.

![My Purchases section](public/ss/ss9.png)

---

### Step 10 — Download working

The download function pulls the file directly from the product record and saves it to your device.

![Download function in action](public/ss/ss10.png)

---

### Step 11 — Verify on Stellar Expert

Click the **Tx** button on any purchase to open the full transaction details — hash, ledger, amount, and more on [stellar.expert](https://stellar.expert).

![Transaction details on Stellar Expert](public/ss/ss11.png)

---

## Configuration

Everything network-related lives in [`src/data/constants.js`](src/data/constants.js):

```js
MARKETPLACE_WALLET  // Stellar address that receives payments
HORIZON_URL         // https://horizon-testnet.stellar.org
NETWORK_PASSPHRASE  // "Test SDF Network ; September 2015"
```

If you want to test with a different receiving wallet, swap `MARKETPLACE_WALLET` for any funded testnet address.

---

## How a Purchase Works

Here's what actually happens when you click the buy button:

1. **Fetch sequence number** — The app queries Horizon with the buyer's public key to get their current account sequence number (required to build a valid transaction).
2. **Build the transaction** — A `Payment` operation is constructed using the Stellar SDK. Destination is `MARKETPLACE_WALLET`, amount is the product price in XLM.
3. **Sign via Freighter** — The unsigned XDR envelope is sent to Freighter, which shows the user a review screen. The user approves and the extension signs it. The app never sees the private key.
4. **Submit to Horizon** — The signed XDR is posted to the Horizon endpoint.
5. **Unlock the download** — On success, the transaction hash is stored in React Context and written to `localStorage`. The product's download button activates and stays unlocked across sessions.

---

## Security Notes

- **No private keys.** Signing happens inside the Freighter extension sandbox. The app only ever works with public addresses and unsigned transaction XDR blobs.
- **Testnet only.** Both the Horizon URL and network passphrase are hardcoded to Testnet. Real XLM from mainnet cannot enter this system.
- **Client-side purchase state.** Records are kept in `localStorage`. Clearing browser storage will reset your purchase history in the UI — but the on-chain transactions still exist and are verifiable any time via the Stellar Expert links.

---

## License

MIT
