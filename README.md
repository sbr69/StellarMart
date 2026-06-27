# StellarMart

StellarMart is a decentralized digital marketplace built on the [Stellar](https://stellar.org) blockchain. It enables users to purchase digital products such as eBooks, music tracks, study notes, and templates using XLM (Lumens) via the Stellar Testnet. 

The application utilizes the **Freighter Wallet** (and is extensible to other Stellar-supported wallets) to facilitate secure, client-side transaction signing. The user interface features an editorial light-theme layout built with React and Tailwind CSS, prioritizing structured typography and clean, accessible user flows.

---

## Features

- **Wallet Integration** — Instant connection and disconnection using Freighter Wallet.
- **On-Chain Transactions** — Native XLM payments processed directly on the Stellar Testnet via the Horizon API.
- **Instant Downloads** — Purchased digital products are instantly unlocked and downloadable directly from the browser.
- **Friendbot Faucet** — Built-in funding feature to request test XLM directly from the wallet interface.
- **Explorer Links** — Seamless redirection to check balances and transaction statuses on the Stellar Expert block explorer.
- **Editorial Visuals** — A structured, print-inspired design language utilizing the Cormorant Garamond and Plus Jakarta Sans typefaces.

---

## Visual Walkthrough

Here is a step-by-step breakdown of how the marketplace operates:

### 1. Connecting Wallet
Users must connect their Freighter wallet to see their current XLM balance.

<!-- TODO: Add screenshot of wallet connection screen here -->
<!-- <img src="screenshots/connect-wallet.png" alt="Connect Wallet Screen" width="800" /> -->

### 2. Browsing & Buying
Products can be filtered by category or searched in real-time. Unpurchased items show their price in XLM and a buy button.

<!-- TODO: Add screenshot of product catalog and search here -->
<!-- <img src="screenshots/product-catalog.png" alt="Product Catalog Screen" width="800" /> -->

### 3. Confirming Transaction
Upon clicking buy, a 4-step modal guides the user through building, signing (via the wallet extension pop-up), submitting, and confirming the transaction on-chain.

<!-- TODO: Add screenshot of transaction signing flow here -->
<!-- <img src="screenshots/transaction-flow.png" alt="Transaction Confirmation Modal" width="800" /> -->

### 4. Unlocking Downloads
Once confirmed, the transaction hash is recorded locally, and the button changes to download the purchased file.

<!-- TODO: Add screenshot of unlocked product downloads here -->
<!-- <img src="screenshots/downloads-unlocked.png" alt="Unlocked Downloads" width="800" /> -->

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Tailwind CSS |
| **Blockchain Client** | `@stellar/stellar-sdk` (v16.0.1) |
| **Wallet API** | `@stellar/freighter-api` (v6.0.1) |
| **Network** | Stellar Testnet (Horizon) |
| **Icons** | Lucide React |
| **Notifications** | React Hot Toast |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [Freighter Wallet](https://freighter.app/) browser extension installed
- Freighter configured to use the **Test Network** (Settings > Network > Testnet)

### Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/stellar-project.git
   cd stellar-project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Initialize download assets:**
   The application expects download files to exist in `public/downloads/`. You can create placeholder files or run the following commands to download mock assets:
   ```bash
   mkdir -p public/downloads
   curl -L -o public/downloads/react-mastery.pdf https://raw.githubusercontent.com/posquit0/Awesome-CV/master/examples/coverletter.pdf
   curl -L -o public/downloads/rust-systems.pdf https://raw.githubusercontent.com/posquit0/Awesome-CV/master/examples/coverletter.pdf
   curl -L -o public/downloads/dsa-ultimate.pdf https://raw.githubusercontent.com/posquit0/Awesome-CV/master/examples/coverletter.pdf
   curl -L -o public/downloads/ml-foundations.pdf https://raw.githubusercontent.com/posquit0/Awesome-CV/master/examples/coverletter.pdf
   curl -L -o public/downloads/blockchain-dev.pdf https://raw.githubusercontent.com/posquit0/Awesome-CV/master/examples/coverletter.pdf
   curl -L -o public/downloads/dev-portfolio.zip https://github.com/daattali/beautiful-jekyll/archive/refs/heads/master.zip
   curl -L -o public/downloads/resume-pro.zip https://github.com/posquit0/Awesome-CV/archive/refs/heads/master.zip
   curl -L -o public/downloads/neon-horizons.flac https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3
   curl -L -o public/downloads/midnight-protocol.flac https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3
   curl -L -o public/downloads/solar-drift.flac https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3
   ```

4. **Add a Logo:**
   Add a PNG logo named `logo.png` to the `public/` directory (e.g., `public/logo.png`) to render the branding in the navbar and footer.

5. **Start the development server:**
   ```bash
   npm start
   ```
   
   The application will launch at `https://localhost:3000`. 
   
   > **Note:** React is configured to start with HTTPS. Because of the self-signed certificate, your browser will display a warning. Click **Advanced** and select **Proceed to localhost** to access the site. HTTPS is mandatory for Freighter Wallet APIs to connect.

---

Settings are maintained in [src/data/constants.js](src/data/constants.js):

- `MARKETPLACE_WALLET`: The Stellar public address that receives testnet XLM payments (`GAS7MXJI3CIRUPZTA75VBMJXAJGUYCLBPHCTZQWGC7OTVSAKZN553WYX`).
- `HORIZON_URL`: The Stellar Horizon API node endpoint (`https://horizon-testnet.stellar.org`).
- `NETWORK_PASSPHRASE`: Defines the network identification string (`Test SDF Network ; September 2015`).

---

## Architecture Flow

When a user initiates a purchase:
1. **Load Account:** The application queries the Horizon server using the user's public address to fetch the sequence number.
2. **Build Transaction:** A payment operation is constructed using the Stellar SDK targeting the `MARKETPLACE_WALLET` for the exact product price.
3. **Sign Transaction:** The unsigned XDR string is sent to Freighter Wallet. The user reviews and signs the transaction.
4. **Submit Transaction:** The signed XDR string is submitted back to the Horizon endpoint.
5. **Unlock Asset:** Upon receipt confirmation, the transaction hash is mapped to the product ID, saving the state in React Context and the browser's `localStorage` for persistence.

---

## Security

- **Client-Side Signing** — Private keys and seeds never touch this application. Transaction payloads are signed exclusively inside the sandbox of the Freighter browser extension.
- **Sandboxed Testnet** — This system is hardcoded to the Stellar Testnet. Real mainnet XLM funds cannot be used.

---

## License

MIT

