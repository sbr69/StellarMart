import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { usePurchases } from '../context/PurchaseContext';
import { buildPaymentTransaction, submitSignedTransaction } from '../services/stellar';
import { Loader2, CheckCircle2, XCircle, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

const STEPS = ['Building TX', 'Awaiting Signature', 'Submitting', 'Confirmed'];

export default function TransactionModal({ product, onClose, onSuccess }) {
  const { address, sign, refreshBalance } = useWallet();
  const { recordPurchase } = usePurchases();
  const [step, setStep] = useState(0);
  const [error, setError] = useState(null);
  const [txHash, setTxHash] = useState(null);

  const handlePurchase = async () => {
    try {
      setStep(0);
      setError(null);

      const xdr = await buildPaymentTransaction(address, product.price);
      setStep(1);

      const signedXdr = await sign(xdr);
      setStep(2);

      const result = await submitSignedTransaction(signedXdr);
      setStep(3);
      setTxHash(result.hash);

      recordPurchase(product.id, result.hash);
      await refreshBalance();
      toast.success(`Purchased "${product.title}"!`);

      setTimeout(() => {
        onSuccess?.(result.hash);
      }, 2500);
    } catch (err) {
      const message = err?.message || 'Transaction failed';
      setError(message);
      toast.error(message);
    }
  };

  React.useEffect(() => {
    handlePurchase();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isComplete = step === 3 && txHash;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm" onClick={error ? onClose : undefined} />

      <div className="relative w-full max-w-md bg-parchment border border-stone p-6 shadow-xl animate-slide-up">
        <div className="text-center mb-6">
          {error ? (
            <div className="inline-flex items-center justify-center w-14 h-14 bg-terracotta-bg border border-terracotta/25 mb-3">
              <XCircle size={28} className="text-terracotta" />
            </div>
          ) : isComplete ? (
            <div className="inline-flex items-center justify-center w-14 h-14 bg-sage-bg border border-sage/25 mb-3">
              <CheckCircle2 size={28} className="text-sage" />
            </div>
          ) : (
            <div className="inline-flex items-center justify-center w-14 h-14 bg-copper-bg border border-copper/25 mb-3">
              <Loader2 size={28} className="text-copper animate-spin" />
            </div>
          )}

          <h3 className="font-serif text-xl font-bold text-charcoal">
            {error ? 'Transaction Failed' : isComplete ? 'Purchase Complete!' : 'Processing Payment'}
          </h3>
          <p className="text-sm text-warm-grey mt-1">
            {error ? 'Something went wrong' : isComplete ? product.title : `Paying ${product.price} XLM`}
          </p>
        </div>

        {!error && (
          <div className="space-y-3 mb-6">
            {STEPS.map((label, i) => {
              const isActive = i === step && !isComplete;
              const isDone = i < step || isComplete;
              return (
                <div key={label} className="flex items-center gap-3">
                  <div className={`w-8 h-8 flex items-center justify-center text-xs font-bold shrink-0 border transition-all duration-300
                    ${isDone ? 'bg-sage-bg text-sage border-sage/20' : isActive ? 'bg-copper-bg text-copper border-copper/20' : 'bg-oatmeal text-warm-grey/40 border-stone'}`}>
                    {isDone ? <CheckCircle2 size={16} /> : i + 1}
                  </div>
                  <span className={`text-sm transition-colors duration-300
                    ${isDone ? 'text-sage' : isActive ? 'text-charcoal font-semibold' : 'text-warm-grey/40'}`}>
                    {label}
                  </span>
                  {isActive && <Loader2 size={14} className="text-copper animate-spin ml-auto" />}
                </div>
              );
            })}
          </div>
        )}

        {error && (
          <div className="mb-6 p-3 bg-terracotta-bg border border-terracotta/25">
            <p className="text-sm text-terracotta break-all">{error}</p>
          </div>
        )}

        {isComplete && txHash && (
          <div className="mb-6 p-3 bg-sage-bg border border-sage/25">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck size={14} className="text-sage" />
              <span className="text-xs font-semibold text-sage">Transaction Hash</span>
            </div>
            <a
              href={`https://stellar.expert/explorer/testnet/tx/${txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-copper hover:underline font-mono break-all"
            >
              {txHash}
            </a>
          </div>
        )}

        {(error || isComplete) && (
          <button
            onClick={onClose}
            className={`w-full py-3 text-sm font-bold border transition-all duration-200
              ${isComplete
                ? 'bg-charcoal text-alabaster border-charcoal hover:bg-sage hover:border-sage'
                : 'bg-oatmeal text-charcoal border-stone hover:bg-stone'
              }`}
          >
            {isComplete ? 'Done' : 'Close'}
          </button>
        )}
      </div>
    </div>
  );
}
