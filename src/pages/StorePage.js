import React from 'react';
import HeroSection from '../components/HeroSection';
import ProductGrid from '../components/ProductGrid';

export default function StorePage() {
  return (
    <main className="animate-fade-in">
      <HeroSection />
      <ProductGrid />
    </main>
  );
}
