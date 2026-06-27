import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useWallet } from './WalletContext';

const PurchaseContext = createContext(null);

function getStorageKey(addr) {
  return `stellar_purchases_${addr}`;
}

export function PurchaseProvider({ children }) {
  const { address, connected } = useWallet();
  const [purchases, setPurchases] = useState([]);

  useEffect(() => {
    if (connected && address) {
      const stored = localStorage.getItem(getStorageKey(address));
      setPurchases(stored ? JSON.parse(stored) : []);
    } else {
      setPurchases([]);
    }
  }, [address, connected]);

  const recordPurchase = useCallback((productId, txHash) => {
    const entry = { productId, txHash, timestamp: Date.now() };
    setPurchases((prev) => {
      const next = [...prev, entry];
      if (address) {
        localStorage.setItem(getStorageKey(address), JSON.stringify(next));
      }
      return next;
    });
  }, [address]);

  const isPurchased = useCallback(
    (productId) => purchases.some((p) => p.productId === productId),
    [purchases]
  );

  const getPurchaseHistory = useCallback(() => purchases, [purchases]);

  const getTxHash = useCallback(
    (productId) => {
      const p = purchases.find((e) => e.productId === productId);
      return p ? p.txHash : null;
    },
    [purchases]
  );

  return (
    <PurchaseContext.Provider value={{ purchases, recordPurchase, isPurchased, getPurchaseHistory, getTxHash }}>
      {children}
    </PurchaseContext.Provider>
  );
}

export function usePurchases() {
  const ctx = useContext(PurchaseContext);
  if (!ctx) throw new Error('usePurchases must be used within PurchaseProvider');
  return ctx;
}
