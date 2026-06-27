import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export default function HeroSection() {
  const { connected } = useWallet();

  return (
    <section className="relative pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-5">
          <div className="col-span-12 lg:col-span-8 bg-parchment border border-stone p-8 sm:p-12 flex flex-col justify-between min-h-[380px] relative overflow-hidden transition-all duration-300 hover:shadow-md">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-sage-bg border border-sage/20 mb-6">
                <Sparkles size={14} className="text-sage" />
                <span className="text-xs font-semibold text-sage">Powered by Stellar Network</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-charcoal leading-[1.05] tracking-tight mb-6">
                Digital Products,
                <span className="block font-serif font-light italic text-terracotta mt-1">
                  Decentralized Payments
                </span>
              </h1>

              <p className="max-w-xl text-base sm:text-lg text-warm-grey leading-relaxed mb-8">
                Browse eBooks, music, study notes, and templates. Pay instantly with XLM on the Stellar
                testnet — fast, transparent, and near-zero fees.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a
                href="#products"
                className="group flex items-center gap-2 px-6 py-3 border border-charcoal bg-charcoal text-alabaster
                  hover:bg-terracotta hover:border-terracotta active:scale-[0.98] transition-all duration-200"
              >
                Browse Products
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
              {!connected && (
                <span className="text-xs font-medium text-warm-grey">
                  Connect your wallet to start buying
                </span>
              )}
            </div>
          </div>

          <div className="col-span-12 sm:col-span-6 lg:col-span-4 bg-oatmeal border border-stone p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-md">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-warm-grey">Network Performance</span>
              <h3 className="font-serif text-2xl font-bold text-charcoal mt-2 mb-6">Real-time ledger processing</h3>
            </div>
            <div className="grid grid-cols-2 gap-y-6 gap-x-4">
              {[
                { label: 'Products', value: '10+' },
                { label: 'Categories', value: '4' },
                { label: 'TX Fee', value: '~0.00001' },
                { label: 'Confirmation', value: '~5s' },
              ].map(({ label, value }) => (
                <div key={label} className="border-l border-stone pl-3">
                  <p className="text-2xl font-serif font-bold text-copper">{value}</p>
                  <p className="text-[10px] uppercase font-bold tracking-wider text-warm-grey mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-12 sm:col-span-6 lg:col-span-4 bg-terracotta-bg border border-terracotta/20 p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-md">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-terracotta">Stellar Blockchain</span>
              <h3 className="font-serif text-xl font-bold text-charcoal mt-2 mb-4">Instant Settlement</h3>
            </div>
            <p className="text-sm text-warm-grey leading-relaxed">
              No intermediaries, zero delays. Media files are made available immediately upon transaction confirmation on-chain.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-8 bg-sage-bg border border-sage/20 p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 transition-all duration-300 hover:shadow-md">
            <div className="max-w-md">
              <span className="text-xs font-semibold uppercase tracking-wider text-sage">Ecosystem</span>
              <p className="text-sm text-warm-grey leading-relaxed mt-2">
                StellarMart supports testnet operations using Albedo, Freighter, or xBull. Fund your account instantly using our Friendbot integration.
              </p>
            </div>
            <div className="shrink-0 bg-alabaster border border-stone px-4 py-2 font-serif text-lg font-bold text-charcoal">
              Testnet Enabled
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
