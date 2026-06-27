import React, { useState, useRef, useEffect } from 'react';
import { useWallet } from '../context/WalletContext';
import { usePurchases } from '../context/PurchaseContext';
import { fundWithFriendbot } from '../services/stellar';
import { EXPLORER_BASE } from '../data/constants';
import { Wallet, LogOut, Copy, Check, ExternalLink, Droplets, ChevronDown } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ConnectWalletButton() {
  const { address, balance, connected, connecting, connect, disconnect, refreshBalance } = useWallet();
  const { purchases } = usePurchases();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [funding, setFunding] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleConnect = async () => {
    try {
      await connect();
      toast.success('Wallet connected');
    } catch (err) {
      toast.error(err.message || 'Failed to connect wallet');
    }
  };

  const handleDisconnect = () => {
    disconnect();
    setDropdownOpen(false);
    toast.success('Wallet disconnected');
  };

  const copyAddress = async () => {
    await navigator.clipboard.writeText(address);
    setCopied(true);
    toast.success('Address copied');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFundWallet = async () => {
    setFunding(true);
    try {
      await fundWithFriendbot(address);
      await refreshBalance();
      toast.success('10,000 XLM funded from Friendbot!');
    } catch (err) {
      toast.error(err.message || 'Funding failed');
    } finally {
      setFunding(false);
    }
  };

  const truncatedAddress = address ? `${address.slice(0, 4)}...${address.slice(-4)}` : '';

  if (!connected) {
    return (
      <button
        onClick={handleConnect}
        disabled={connecting}
        className="relative group flex items-center gap-2 px-5 py-2 border border-charcoal font-semibold text-sm
          bg-charcoal text-alabaster hover:bg-terracotta hover:border-terracotta
          active:scale-[0.98] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <Wallet size={16} />
        {connecting ? (
          <>
            <span className="inline-block w-4 h-4 border-2 border-alabaster/30 border-t-alabaster rounded-full animate-spin" />
            Connecting...
          </>
        ) : (
          'Connect Wallet'
        )}
      </button>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="flex items-center gap-3 px-4 py-2 border border-stone bg-parchment hover:bg-oatmeal transition-all duration-200"
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-sage animate-pulse" />
          <span className="text-sm font-mono text-charcoal">{truncatedAddress}</span>
        </div>
        <div className="h-4 w-px bg-stone" />
        <span className="text-sm font-semibold text-copper">
          {Number(balance).toFixed(2)} XLM
        </span>
        <ChevronDown size={14} className={`text-warm-grey transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
      </button>

      {dropdownOpen && (
        <div className="absolute right-0 top-full mt-2 w-72 bg-parchment border border-stone
          shadow-lg p-4 z-50 animate-fade-in">
          <div className="mb-3">
            <p className="text-xs text-warm-grey mb-1">Wallet Address</p>
            <div className="flex items-center gap-2">
              <code className="text-xs text-charcoal bg-oatmeal p-1 font-mono truncate flex-1">{address}</code>
              <button onClick={copyAddress} className="text-warm-grey hover:text-charcoal transition-colors">
                {copied ? <Check size={14} className="text-sage" /> : <Copy size={14} />}
              </button>
            </div>
          </div>

          <div className="mb-3 p-3 bg-oatmeal border border-stone">
            <p className="text-xs text-warm-grey mb-1">Balance</p>
            <p className="text-lg font-bold text-charcoal">{Number(balance).toFixed(4)} <span className="text-copper text-sm">XLM</span></p>
          </div>

          <div className="mb-3">
            <p className="text-xs text-warm-grey mb-1">Purchases</p>
            <p className="text-sm text-charcoal">{purchases.length} item{purchases.length !== 1 ? 's' : ''}</p>
          </div>

          <div className="space-y-2">
            <button
              onClick={handleFundWallet}
              disabled={funding}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm border border-copper/25
                bg-copper-bg text-copper hover:bg-copper hover:text-alabaster transition-colors disabled:opacity-50"
            >
              <Droplets size={14} />
              {funding ? 'Funding...' : 'Fund with Friendbot'}
            </button>

            <a
              href={`${EXPLORER_BASE}/account/${address}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm border border-stone
                bg-oatmeal text-charcoal hover:bg-stone transition-colors"
            >
              <ExternalLink size={14} />
              View on Explorer
            </a>

            <button
              onClick={handleDisconnect}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm border border-terracotta/25
                bg-terracotta-bg text-terracotta hover:bg-terracotta hover:text-alabaster transition-colors"
            >
              <LogOut size={14} />
              Disconnect
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
