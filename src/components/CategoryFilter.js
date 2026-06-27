import React from 'react';
import { CATEGORIES } from '../data/constants';

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`px-4 py-1.5 border text-sm font-semibold transition-all duration-200
            ${active === cat
              ? 'bg-charcoal text-alabaster border-charcoal'
              : 'bg-parchment text-warm-grey border-stone hover:text-charcoal hover:bg-oatmeal'
            }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
