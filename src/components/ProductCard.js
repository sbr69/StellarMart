import React, { useState } from 'react';
import { Star, ShoppingCart, Download, Tag } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import { usePurchases } from '../context/PurchaseContext';
import TransactionModal from './TransactionModal';
import DownloadButton from './DownloadButton';

const CATEGORY_EMOJIS = {
  eBooks: '📖',
  Music: '🎵',
  'Study Notes': '📝',
  Templates: '🎨',
};

const CATEGORY_COLORS = {
  eBooks: 'bg-sage-bg text-sage border-sage/20',
  Music: 'bg-copper-bg text-copper border-copper/20',
  'Study Notes': 'bg-terracotta-bg text-terracotta border-terracotta/20',
  Templates: 'bg-charcoal/5 text-charcoal border-charcoal/10',
};

export default function ProductCard({ product, onViewDetails }) {
  const { connected } = useWallet();
  const { isPurchased } = usePurchases();
  const [showTxModal, setShowTxModal] = useState(false);

  const purchased = isPurchased(product.id);

  return (
    <>
      <div className="group relative bg-parchment border border-stone overflow-hidden
        hover:border-sage hover:shadow-md transition-all duration-300 cursor-pointer"
        onClick={() => onViewDetails(product)}
      >
        {purchased && (
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1 px-2 py-0.5 bg-sage text-alabaster border border-sage/20">
            <Download size={10} className="text-alabaster" />
            <span className="text-[10px] font-bold text-alabaster uppercase tracking-wider">Owned</span>
          </div>
        )}

        <div className="h-40 bg-oatmeal border-b border-stone flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-sage-bg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <span className="text-5xl transition-transform duration-300 group-hover:scale-105">
            {CATEGORY_EMOJIS[product.category] || '📦'}
          </span>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${CATEGORY_COLORS[product.category] || ''}`}>
              <Tag size={8} />
              {product.category}
            </span>
            <div className="flex items-center gap-1">
              <Star size={12} className="text-terracotta fill-terracotta" />
              <span className="text-xs text-warm-grey">{product.rating}</span>
            </div>
          </div>

          <h3 className="font-serif text-lg font-bold text-charcoal mb-1.5 group-hover:text-terracotta transition-colors duration-200">
            {product.title}
          </h3>

          <p className="text-xs text-warm-grey mb-2">{product.author}</p>

          <p className="text-sm text-warm-grey/90 line-clamp-2 mb-4 leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-center gap-3 text-xs text-warm-grey/60 mb-4 border-t border-stone pt-3">
            <span>{product.format}</span>
            <span>·</span>
            <span>{product.fileSize}</span>
            <span>·</span>
            <span>{product.sales.toLocaleString()} sold</span>
          </div>

          <div className="flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
            <div>
              <span className="text-xl font-bold text-charcoal">{product.price}</span>
              <span className="text-sm text-copper font-semibold ml-1">XLM</span>
            </div>

            {purchased ? (
              <DownloadButton product={product} />
            ) : connected ? (
              <button
                onClick={() => setShowTxModal(true)}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold border border-charcoal
                  bg-charcoal text-alabaster hover:bg-terracotta hover:border-terracotta
                  active:scale-[0.97] transition-all duration-200"
              >
                <ShoppingCart size={14} />
                Buy
              </button>
            ) : (
              <span className="text-xs text-warm-grey/60 italic">Connect wallet</span>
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
