
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface CurrencyWidgetProps {
  eurAmount: number;
}

const EXCHANGE_RATE = 17500; // 1 EUR = 17,500 IDR (approx)

export const CurrencyWidget: React.FC<CurrencyWidgetProps> = ({ eurAmount }) => {
  const [mode, setMode] = useState<'compact' | 'expanded'>('compact');

  const idrAmount = eurAmount * EXCHANGE_RATE;
  const formattedIDR = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumSignificantDigits: 3 }).format(idrAmount);

  return (
    <motion.div 
      layout
      onClick={() => setMode(mode === 'compact' ? 'expanded' : 'compact')}
      className="cursor-pointer bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 rounded-xl p-3 shadow-sm hover:shadow-md transition-all"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-emerald-100 p-1.5 rounded-lg">
            <span className="text-lg">🇮🇩</span>
          </div>
          <div>
            <p className="text-xs text-emerald-600 font-semibold tracking-wide uppercase">Est. Cost</p>
            <p className="font-mono font-bold text-emerald-900">{formattedIDR}</p>
          </div>
        </div>
        <div className="text-right">
            <p className="text-xs text-slate-400">1€ ≈ 17.5k Rp</p>
        </div>
      </div>
      
      {mode === 'expanded' && (
        <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="mt-3 pt-3 border-t border-emerald-100 text-xs text-emerald-700"
        >
            <p>Conversion rate is approximate. Use ATM/Wise for real rates.</p>
        </motion.div>
      )}
    </motion.div>
  );
};
