import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { usePurchases } from '../context/PurchaseContext';
import { EXPLORER_BASE } from '../data/constants';
import products from '../data/products';
import DownloadButton from '../components/DownloadButton';
import ProductDetailModal from '../components/ProductDetailModal';
import { ShoppingBag, ExternalLink, Clock, Wallet } from 'lucide-react';

const CATEGORY_EMOJIS = {
  eBooks: '📖',
  Music: '🎵',
  'Study Notes': '📝',
  Templates: '🎨',
};

export default function PurchasesPage() {
  const { connected } = useWallet();
  const { purchases } = usePurchases();
  const [selectedProduct, setSelectedProduct] = useState(null);

  if (!connected) {
    return (
      <main className="min-h-screen pt-28 animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 bg-oatmeal border border-stone flex items-center justify-center mb-6">
              <Wallet size={32} className="text-warm-grey" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-charcoal mb-2">Connect Your Wallet</h2>
            <p className="text-sm text-warm-grey max-w-sm">
              Connect your Stellar wallet to view your purchased products and download history.
            </p>
          </div>
        </div>
      </main>
    );
  }

  const purchasedProducts = purchases
    .map((p) => {
      const product = products.find((pr) => pr.id === p.productId);
      return product ? { ...product, txHash: p.txHash, purchasedAt: p.timestamp } : null;
    })
    .filter(Boolean)
    .reverse();

  return (
    <main className="min-h-screen pt-28 pb-16 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 pb-6 border-b border-stone">
          <h1 className="font-serif text-3xl font-bold text-charcoal mb-2">My Purchases</h1>
          <p className="text-sm text-warm-grey">
            {purchasedProducts.length} item{purchasedProducts.length !== 1 ? 's' : ''} purchased
          </p>
        </div>

        {purchasedProducts.length > 0 ? (
          <div className="space-y-4">
            {purchasedProducts.map((product) => (
              <div
                key={`${product.id}-${product.txHash}`}
                className="group bg-parchment border border-stone p-5 hover:border-sage transition-all duration-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div
                    className="flex items-center gap-4 flex-1 cursor-pointer"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="w-14 h-14 bg-oatmeal border border-stone flex items-center justify-center shrink-0">
                      <span className="text-2xl">{CATEGORY_EMOJIS[product.category] || '📦'}</span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-base font-bold text-charcoal group-hover:text-terracotta transition-colors truncate">
                        {product.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-1 text-xs text-warm-grey">
                        <span>{product.author}</span>
                        <span>·</span>
                        <span>
                          <strong className="text-charcoal font-semibold">{product.price}</strong> <span className="text-copper">XLM</span>
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Clock size={10} />
                          {new Date(product.purchasedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:shrink-0">
                    <a
                      href={`${EXPLORER_BASE}/tx/${product.txHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-2 text-xs border border-stone
                        bg-oatmeal text-warm-grey hover:text-charcoal hover:bg-stone transition-colors"
                    >
                      <ExternalLink size={12} />
                      TX
                    </a>
                    <div className="w-40">
                      <DownloadButton product={product} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 bg-oatmeal border border-stone flex items-center justify-center mb-6">
              <ShoppingBag size={32} className="text-warm-grey" />
            </div>
            <h2 className="font-serif text-xl font-bold text-charcoal mb-2">No Purchases Yet</h2>
            <p className="text-sm text-warm-grey max-w-sm">
              Your purchased digital products will appear here. Head to the store to browse!
            </p>
          </div>
        )}
      </div>

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </main>
  );
}
