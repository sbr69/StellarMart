import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { setAllowed, getAddress, signTransaction } from '@stellar/freighter-api';
import { fetchBalance } from '../services/stellar';
import { NETWORK_PASSPHRASE } from '../data/constants';

const WalletContext = createContext(null);

export function WalletProvider({ children }) {
  const [address, setAddress] = useState(() => localStorage.getItem('stellar_address') || '');
  const [balance, setBalance] = useState('0');
  const [connected, setConnected] = useState(() => !!localStorage.getItem('stellar_address'));
  const [connecting, setConnecting] = useState(false);

  const refreshBalance = useCallback(async (addr) => {
    const target = addr || address;
    if (!target) return;
    try {
      const bal = await fetchBalance(target);
      setBalance(bal);
    } catch {
      setBalance('0');
    }
  }, [address]);

  useEffect(() => {
    if (connected && address) {
      refreshBalance(address);
    }
  }, [connected, address, refreshBalance]);

  const connect = useCallback(async () => {
    setConnecting(true);
    try {
      await setAllowed();
      const { address: addr } = await getAddress();
      if (!addr) throw new Error('No address returned');

      setAddress(addr);
      setConnected(true);
      localStorage.setItem('stellar_address', addr);
      await refreshBalance(addr);
    } catch (err) {
      setConnected(false);
      setAddress('');
      localStorage.removeItem('stellar_address');
      throw err;
    } finally {
      setConnecting(false);
    }
  }, [refreshBalance]);

  const disconnect = useCallback(() => {
    setAddress('');
    setBalance('0');
    setConnected(false);
    localStorage.removeItem('stellar_address');
  }, []);

  const sign = useCallback(async (xdr) => {
    const { signedTxXdr } = await signTransaction(xdr, {
      networkPassphrase: NETWORK_PASSPHRASE,
      address,
    });
    return signedTxXdr;
  }, [address]);

  return (
    <WalletContext.Provider
      value={{ address, balance, connected, connecting, connect, disconnect, sign, refreshBalance }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error('useWallet must be used within WalletProvider');
  return ctx;
}
