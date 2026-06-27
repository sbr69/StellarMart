import React, { useState } from 'react';
import { X, Star, ShoppingCart, ExternalLink, User, Download as DownloadIcon, Tag } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import { usePurchases } from '../context/PurchaseContext';
import { EXPLORER_BASE } from '../data/constants';
import TransactionModal from './TransactionModal';
import DownloadButton from './DownloadButton';

export default function ProductDetailModal({ product, onClose }) {
  const { connected } = useWallet();
  const { isPurchased, getTxHash } = usePurchases();
  const [showTxModal, setShowTxModal] = useState(false);

  const purchased = isPurchased(product.id);
  const txHash = getTxHash(product.id);

  const categoryColors = {
    eBooks: 'bg-sage-bg text-sage border-sage/20',
    Music: 'bg-copper-bg text-copper border-copper/20',
    'Study Notes': 'bg-terracotta-bg text-terracotta border-terracotta/20',
    Templates: 'bg-charcoal/5 text-charcoal border-charcoal/10',
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm" onClick={onClose} />

        <div className="relative w-full max-w-lg bg-parchment border border-stone overflow-hidden shadow-xl animate-slide-up">
          <div className="h-48 bg-oatmeal border-b border-stone relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-6xl opacity-30">
                {product.category === 'eBooks' && '📖'}
                {product.category === 'Music' && '🎵'}
                {product.category === 'Study Notes' && '📝'}
                {product.category === 'Templates' && '🎨'}
              </div>
            </div>
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-charcoal/10 text-charcoal hover:bg-charcoal/20 transition-colors"
            >
              <X size={18} />
            </button>
            {purchased && (
              <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 bg-sage-bg border border-sage/20 text-sage">
                <DownloadIcon size={12} className="text-sage" />
                <span className="text-xs font-semibold uppercase tracking-wider text-sage">Purchased</span>
              </div>
            )}
          </div>

          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-bold uppercase tracking-wider border mb-2 ${categoryColors[product.category] || ''}`}>
                  <Tag size={10} />
                  {product.category}
                </span>
                <h2 className="font-serif text-2xl font-bold text-charcoal">{product.title}</h2>
              </div>
              <div className="text-right shrink-0 ml-4">
                <p className="text-2xl font-bold text-charcoal">{product.price}</p>
                <p className="text-xs font-semibold text-copper">XLM</p>
              </div>
            </div>

            <p className="text-sm text-warm-grey leading-relaxed mb-5">{product.description}</p>

            <div className="grid grid-cols-3 gap-3 mb-5">
              <div className="p-3 bg-oatmeal border border-stone">
                <div className="flex items-center gap-1.5 mb-1">
                  <User size={12} className="text-warm-grey" />
                  <span className="text-xs text-warm-grey">Author</span>
                </div>
                <p className="text-sm text-charcoal font-semibold">{product.author}</p>
              </div>
              <div className="p-3 bg-oatmeal border border-stone">
                <div className="flex items-center gap-1.5 mb-1">
                  <Star size={12} className="text-terracotta fill-terracotta" />
                  <span className="text-xs text-warm-grey">Rating</span>
                </div>
                <p className="text-sm text-charcoal font-semibold">{product.rating}/5</p>
              </div>
              <div className="p-3 bg-oatmeal border border-stone">
                <div className="flex items-center gap-1.5 mb-1">
                  <ShoppingCart size={12} className="text-warm-grey" />
                  <span className="text-xs text-warm-grey">Sales</span>
                </div>
                <p className="text-sm text-charcoal font-semibold">{product.sales.toLocaleString()}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-warm-grey/80 mb-6">
              <span>Format: <span className="text-charcoal font-semibold">{product.format}</span></span>
              <span>Size: <span className="text-charcoal font-semibold">{product.fileSize}</span></span>
            </div>

            {purchased && txHash && (
              <div className="mb-4 p-3 bg-sage-bg border border-sage/20">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-sage">Transaction</span>
                  <a
                    href={`${EXPLORER_BASE}/tx/${txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-copper font-semibold hover:underline"
                  >
                    View <ExternalLink size={10} />
                  </a>
                </div>
                <p className="text-xs font-mono text-warm-grey mt-1 truncate">{txHash}</p>
              </div>
            )}

            {purchased ? (
              <DownloadButton product={product} />
            ) : connected ? (
              <button
                onClick={() => setShowTxModal(true)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold border border-charcoal
                  bg-charcoal text-alabaster hover:bg-terracotta hover:border-terracotta
                  active:scale-[0.99] transition-all duration-200"
              >
                <ShoppingCart size={16} />
                Buy for {product.price} XLM
              </button>
            ) : (
              <div className="text-center py-3 px-4 bg-oatmeal border border-stone">
                <p className="text-sm text-warm-grey">Connect your wallet to purchase</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showTxModal && (
        <TransactionModal
          product={product}
          onClose={() => setShowTxModal(false)}
          onSuccess={() => setShowTxModal(false)}
        />
      )}
    </>
  );
}
