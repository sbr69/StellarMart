import React from 'react';
import { EXPLORER_BASE } from '../data/constants';
import { ExternalLink, TestTube2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-stone bg-oatmeal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <img
                src="/logo.png"
                alt="StellarMart"
                className="w-8 h-8 object-contain"
              />
              <span className="font-serif font-bold text-lg text-charcoal">StellarMart</span>
            </div>
            <p className="text-sm text-warm-grey leading-relaxed">
              A decentralized digital marketplace powered by Stellar. Buy and sell digital products with near-instant XLM payments.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-charcoal mb-4">Resources</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="https://stellar.org" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-warm-grey hover:text-copper transition-colors">
                  <ExternalLink size={12} /> Stellar Network
                </a>
              </li>
              <li>
                <a href={EXPLORER_BASE} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-warm-grey hover:text-copper transition-colors">
                  <ExternalLink size={12} /> Testnet Explorer
                </a>
              </li>
              <li>
                <a href="https://laboratory.stellar.org" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-warm-grey hover:text-copper transition-colors">
                  <ExternalLink size={12} /> Stellar Lab
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-charcoal mb-4">Wallets</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="https://freighter.app" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-warm-grey hover:text-copper transition-colors">
                  <ExternalLink size={12} /> Freighter
                </a>
              </li>
              <li>
                <a href="https://xbull.app" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-warm-grey hover:text-copper transition-colors">
                  <ExternalLink size={12} /> xBull
                </a>
              </li>
              <li>
                <a href="https://albedo.link" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-warm-grey hover:text-copper transition-colors">
                  <ExternalLink size={12} /> Albedo
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-stone flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <TestTube2 size={14} className="text-terracotta" />
            <span className="text-xs font-semibold text-terracotta/80">Running on Stellar Testnet</span>
          </div>
          <p className="text-xs text-warm-grey/50">&copy; {new Date().getFullYear()} StellarMart. Built on the Stellar Network.</p>
        </div>
      </div>
    </footer>
  );
}
