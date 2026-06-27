import React, { useState } from 'react';
import { Store, ShoppingBag, Menu, X, TestTube2 } from 'lucide-react';
import ConnectWalletButton from './ConnectWalletButton';

export default function Navbar({ currentPage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: 'store', label: 'Store', icon: Store },
    { id: 'purchases', label: 'My Purchases', icon: ShoppingBag },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-alabaster/80 backdrop-blur-xl border-b border-stone">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <button
              onClick={() => onNavigate('store')}
              className="flex items-center gap-2.5 group"
            >
              <img
                src="/logo.png"
                alt="StellarMart"
                className="w-8 h-8 object-contain transition-transform group-hover:scale-105"
              />
              <span className="font-serif font-bold text-lg text-charcoal hidden sm:block">
                StellarMart
              </span>
            </button>

            <div className="hidden md:flex items-center gap-2">
              {navLinks.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => onNavigate(id)}
                  className={`flex items-center gap-2 px-4 py-1.5 border transition-all duration-200 text-sm font-medium
                    ${currentPage === id
                      ? 'text-charcoal bg-parchment border-stone'
                      : 'text-warm-grey bg-transparent border-transparent hover:text-charcoal hover:bg-oatmeal'
                    }`}
                >
                  <Icon size={14} />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-terracotta-bg border border-terracotta/25">
              <TestTube2 size={12} className="text-terracotta" />
              <span className="text-xs font-semibold text-terracotta">TESTNET</span>
            </div>

            <ConnectWalletButton />

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-warm-grey hover:text-charcoal"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-stone bg-alabaster/95 backdrop-blur-xl animate-fade-in">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => { onNavigate(id); setMobileOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 border text-sm font-medium transition-colors
                  ${currentPage === id
                    ? 'text-charcoal bg-parchment border-stone'
                    : 'text-warm-grey bg-transparent border-transparent hover:text-charcoal hover:bg-oatmeal'
                  }`}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
            <div className="pt-2 sm:hidden">
              <div className="flex items-center gap-1.5 px-4 py-2">
                <TestTube2 size={12} className="text-terracotta" />
                <span className="text-xs font-semibold text-terracotta">TESTNET</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
