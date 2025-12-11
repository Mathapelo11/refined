import React from 'react';
import { X, AlertCircle, Coins, Zap } from 'lucide-react';

interface UsageInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UsageInfoModal: React.FC<UsageInfoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200 border border-white/20 dark:border-slate-700">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl text-indigo-600 dark:text-indigo-400">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">API Usage & Limits</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Powered by Gemini 2.5 Flash</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Free Tier */}
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 border border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs font-bold rounded uppercase tracking-wide">
                  Free Tier
                </span>
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Rate Limits</h3>
              </div>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex justify-between">
                  <span>Requests Per Minute (RPM)</span>
                  <span className="font-mono font-medium">15</span>
                </li>
                <li className="flex justify-between">
                  <span>Tokens Per Minute (TPM)</span>
                  <span className="font-mono font-medium">1 Million</span>
                </li>
                <li className="flex justify-between">
                  <span>Requests Per Day (RPD)</span>
                  <span className="font-mono font-medium">1,500</span>
                </li>
              </ul>
            </div>

            {/* Paid Tier */}
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 border border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1 bg-indigo-100 dark:bg-indigo-900/30 rounded text-indigo-600 dark:text-indigo-400">
                  <Coins className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Pay-as-you-go Pricing</h3>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Input (Prompts)</p>
                  <p className="font-mono text-slate-700 dark:text-slate-300">$0.075 <span className="text-slate-400 text-xs">/ 1M tokens</span></p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Output (Response)</p>
                  <p className="font-mono text-slate-700 dark:text-slate-300">$0.30 <span className="text-slate-400 text-xs">/ 1M tokens</span></p>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-500 leading-relaxed">
                Paid plans offer higher rate limits (up to 1,000 RPM) and remove the daily request cap.
              </p>
            </div>

            {/* Disclaimer */}
            <div className="flex gap-3 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl">
              <AlertCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <p className="text-xs text-indigo-800 dark:text-indigo-200 leading-relaxed">
                This application uses the Gemini API. Usage is subject to Google's Generative AI terms of service. Token counts shown are estimates from the API response.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};