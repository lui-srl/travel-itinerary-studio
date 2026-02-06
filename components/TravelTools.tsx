
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PhoneIcon, CloseIcon } from './icons';

interface TravelToolsProps {
  onClose: () => void;
}

export const TravelTools: React.FC<TravelToolsProps> = ({ onClose }) => {
  const phrases = [
    { en: "Thank you", id: "Terima kasih", pro: "Teh-ree-mah Kah-see" },
    { en: "How much?", id: "Berapa harganya?", pro: "Buh-rah-pah har-gah-nyah" },
    { en: "Good morning", id: "Selamat pagi", pro: "Se-lah-mat pah-gee" },
    { en: "Excuse me", id: "Permisi", pro: "Per-mee-see" },
    { en: "I don't understand", id: "Saya tidak mengerti", pro: "Sah-yah tee-dak meng-er-tee" },
    { en: "Water", id: "Air", pro: "Ah-yer" },
    { en: "Toilet", id: "Kamar kecil", pro: "Kah-mar ke-chill" },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
       <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        />
        <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-sm bg-white h-full shadow-2xl flex flex-col"
        >
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <h2 className="font-bold text-lg">Travel Tools</h2>
                <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full">
                    <CloseIcon className="h-6 w-6 text-slate-600" />
                </button>
            </div>

            <div className="flex-grow overflow-y-auto p-4 space-y-6">
                {/* Emergency Section */}
                <section>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Emergency</h3>
                    <div className="grid grid-cols-2 gap-3">
                        <a href="tel:110" className="flex flex-col items-center p-4 bg-red-50 rounded-xl border border-red-100 active:scale-95 transition-transform">
                            <PhoneIcon className="h-6 w-6 text-red-600 mb-1" />
                            <span className="font-bold text-red-800">Police</span>
                            <span className="text-xs text-red-500">110</span>
                        </a>
                        <a href="tel:118" className="flex flex-col items-center p-4 bg-red-50 rounded-xl border border-red-100 active:scale-95 transition-transform">
                            <div className="h-6 w-6 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-xs mb-1">+</div>
                            <span className="font-bold text-red-800">Ambulance</span>
                            <span className="text-xs text-red-500">118</span>
                        </a>
                    </div>
                </section>

                {/* Phrasebook */}
                <section>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Phrasebook</h3>
                    <div className="space-y-2">
                        {phrases.map((item, i) => (
                            <div key={i} className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                                <div className="flex justify-between items-center">
                                    <span className="font-medium text-slate-900">{item.en}</span>
                                    <span className="font-bold text-teal-600">{item.id}</span>
                                </div>
                                <div className="text-xs text-slate-400 mt-1 font-mono italic">
                                    "{item.pro}"
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </motion.div>
    </div>
  );
};