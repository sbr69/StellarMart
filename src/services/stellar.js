import * as StellarSdk from '@stellar/stellar-sdk';
import { HORIZON_URL, MARKETPLACE_WALLET, NETWORK_PASSPHRASE } from '../data/constants';

const server = new StellarSdk.Horizon.Server(HORIZON_URL);

export async function fetchBalance(address) {
  try {
    const account = await server.loadAccount(address);
    const native = account.balances.find((b) => b.asset_type === 'native');
    return native ? native.balance : '0';
  } catch (err) {
    if (err?.response?.status === 404) return '0';
    throw err;
  }
}

export async function buildPaymentTransaction(sourceAddress, amount) {
  const account = await server.loadAccount(sourceAddress);
  const fee = await server.fetchBaseFee();

  const transaction = new StellarSdk.TransactionBuilder(account, {
    fee: String(fee),
    networkPassphrase: NETWORK_PASSPHRASE,
  })
    .addOperation(
      StellarSdk.Operation.payment({
        destination: MARKETPLACE_WALLET,
        asset: StellarSdk.Asset.native(),
        amount: String(amount),
      })
    )
    .setTimeout(30)
    .build();

  return transaction.toXDR();
}

export async function submitSignedTransaction(signedXdr) {
  const transaction = StellarSdk.TransactionBuilder.fromXDR(
    signedXdr,
    NETWORK_PASSPHRASE
  );
  const response = await server.submitTransaction(transaction);
  return {
    hash: response.hash,
    success: response.successful,
    ledger: response.ledger,
  };
}

export async function fundWithFriendbot(address) {
  const response = await fetch(
    `https://friendbot.stellar.org?addr=${encodeURIComponent(address)}`
  );
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.detail || 'Friendbot funding failed');
  }
  return response.json();
}
