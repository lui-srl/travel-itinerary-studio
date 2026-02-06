
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FoodItem } from '../types';
import { CloseIcon } from './icons';

interface FoodModalProps {
  food: FoodItem;
  onClose: () => void;
}

export const FoodModal: React.FC<FoodModalProps> = ({ food, onClose }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!food) return null;

  // Mock ingredients if missing (since we updated types but maybe not data)
  const ingredients = food.ingredients || ['Spices', 'Chili', 'Local Herbs', 'Love'];
  const gallery = food.gallery || [
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=2070&auto=format&fit=crop'
  ];

  const modalContent = (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 font-sans">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
        />
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        >
            <button 
                onClick={onClose} 
                className="absolute top-4 right-4 z-10 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-md transition-colors"
            >
                <CloseIcon className="h-5 w-5" />
            </button>

            {/* Gallery / Hero */}
            <div className="h-64 relative shrink-0">
                <img src={gallery[0]} alt={food.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 text-white">
                    <h2 className="text-3xl font-extrabold tracking-tight mb-1">{food.name}</h2>
                    <p className="text-sm font-medium text-amber-400 uppercase tracking-widest">Local Delicacy</p>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto custom-scrollbar">
                <p className="text-slate-600 leading-relaxed mb-6 text-lg">{food.description}</p>

                <div className="mb-6">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Key Ingredients</h3>
                    <div className="flex flex-wrap gap-2">
                        {ingredients.map((ing, i) => (
                            <span key={i} className="px-3 py-1 bg-amber-50 text-amber-800 text-sm font-medium rounded-full border border-amber-100">
                                {ing}
                            </span>
                        ))}
                    </div>
                </div>

                {gallery.length > 1 && (
                     <div>
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Gallery</h3>
                        <div className="grid grid-cols-2 gap-2">
                            {gallery.slice(1).map((img, i) => (
                                <img key={i} src={img} className="rounded-xl h-32 w-full object-cover" alt="Gallery" />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );

  return mounted ? createPortal(modalContent, document.body) : null;
};
