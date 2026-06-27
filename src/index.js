import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { WalletProvider } from './context/WalletContext';
import { PurchaseProvider } from './context/PurchaseContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <WalletProvider>
      <PurchaseProvider>
        <App />
      </PurchaseProvider>
    </WalletProvider>
  </React.StrictMode>
);
