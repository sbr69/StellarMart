import React, { useState, useMemo } from 'react';
import ProductCard from './ProductCard';
import ProductDetailModal from './ProductDetailModal';
import CategoryFilter from './CategoryFilter';
import SearchBar from './SearchBar';
import products from '../data/products';
import { PackageSearch } from 'lucide-react';

export default function ProductGrid() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = category === 'All' || p.category === category;
      const matchesSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase()) ||
        p.author.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  return (
    <section id="products" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-serif text-3xl font-bold text-charcoal">Browse Products</h2>
            <p className="text-sm text-warm-grey mt-1">{filtered.length} product{filtered.length !== 1 ? 's' : ''} available</p>
          </div>
          <SearchBar value={search} onChange={setSearch} />
        </div>

        <div className="mb-8">
          <CategoryFilter active={category} onChange={setCategory} />
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={setSelectedProduct}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <PackageSearch size={48} className="text-warm-grey/30 mb-4" />
            <p className="text-lg font-bold text-charcoal">No products found</p>
            <p className="text-sm text-warm-grey mt-1">Try a different search or category</p>
          </div>
        )}
      </div>

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
}
