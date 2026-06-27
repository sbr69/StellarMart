import React from 'react';
import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full sm:w-72">
      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-warm-grey" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search products..."
        className="w-full pl-10 pr-4 py-2 border border-stone text-sm text-charcoal placeholder-warm-grey/50
          bg-parchment focus:border-charcoal focus:bg-alabaster focus:outline-none transition-all duration-200"
      />
    </div>
  );
}
