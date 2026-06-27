import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import StorePage from './pages/StorePage';
import PurchasesPage from './pages/PurchasesPage';

export default function App() {
  const [page, setPage] = useState('store');

  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-charcoal">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#EBE6DC',
            color: '#1C1B18',
            border: '1px solid #DDD8CD',
            borderRadius: '4px',
            fontSize: '14px',
            fontFamily: 'Plus Jakarta Sans, sans-serif',
          },
          success: { iconTheme: { primary: '#5F7366', secondary: '#F9F6F0' } },
          error: { iconTheme: { primary: '#BD6D55', secondary: '#F9F6F0' } },
        }}
      />
      <Navbar currentPage={page} onNavigate={setPage} />
      <div className="flex-1">
        {page === 'store' && <StorePage />}
        {page === 'purchases' && <PurchasesPage />}
      </div>
      <Footer />
    </div>
  );
}
