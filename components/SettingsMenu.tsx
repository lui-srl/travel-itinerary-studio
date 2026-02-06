
import React from 'react';
import { motion } from 'framer-motion';
import { CloseIcon, GlobeIcon, SettingsIcon, LogOutIcon } from './icons';

interface SettingsMenuProps {
  onClose: () => void;
}

export const SettingsMenu: React.FC<SettingsMenuProps> = ({ onClose }) => {
  const phrases = [
    { en: "Thank you", id: "Grazie", pro: "Grah-tsee-eh" },
    { en: "How much?", id: "Quanto costa?", pro: "Kwan-toh cos-tah" },
    { en: "Good morning", id: "Buongiorno", pro: "Bwon-jor-no" },
    { en: "Excuse me", id: "Mi scusi", pro: "Mee skoo-zee" },
    { en: "I don't understand", id: "Non capisco", pro: "Non kah-pees-koh" },
  ];

  return (
    <div className="fixed inset-0 z-[2000] flex justify-end">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
      />
      
      {/* Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative w-full max-w-sm bg-white h-full shadow-2xl flex flex-col font-sans"
      >
        {/* Header */}
        <div className="p-5 flex justify-between items-center bg-white border-b border-slate-50">
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Menu</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <CloseIcon className="h-6 w-6 text-slate-400" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-grow overflow-y-auto px-5 py-6 custom-scrollbar space-y-8">
            
            {/* User Profile */}
            <div className="flex items-center space-x-4">
                <div className="h-14 w-14 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 text-xl font-bold border-2 border-white shadow-md">
                    D
                </div>
                <div>
                    <h3 className="text-lg font-bold text-slate-900">Davide</h3>
                    <p className="text-sm text-slate-500 font-medium">daede86@gmail.com</p>
                </div>
            </div>

            {/* Navigation Links */}
            <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Navigation</h4>
                <button className="w-full flex items-center p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md hover:border-teal-200 transition-all text-left group">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg mr-4 group-hover:bg-blue-100 transition-colors">
                        <GlobeIcon className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="font-bold text-slate-800">All Trips</p>
                        <p className="text-xs text-slate-500">View past and upcoming adventures</p>
                    </div>
                </button>
                <button className="w-full flex items-center p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md hover:border-teal-200 transition-all text-left group">
                    <div className="p-2 bg-slate-50 text-slate-600 rounded-lg mr-4 group-hover:bg-slate-100 transition-colors">
                        <SettingsIcon className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="font-bold text-slate-800">Trip Settings</p>
                        <p className="text-xs text-slate-500">Edit Natale</p>
                    </div>
                </button>
            </div>

            {/* Tools Widget (Italian Phrases) */}
            <div>
                 <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Tools</h4>
                 <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                     {/* Widget Header with Image */}
                     <div className="relative h-24 bg-slate-800">
                         <img 
                            src="https://images.unsplash.com/photo-1529154036614-a60975f5c760?q=80&w=2076&auto=format&fit=crop" 
                            alt="Rome" 
                            className="w-full h-full object-cover opacity-60"
                         />
                         <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                         <div className="absolute bottom-3 left-4 text-white">
                             <h3 className="font-bold text-lg">Italian Phrases</h3>
                             <p className="text-[10px] opacity-80">Essential vocabulary for Rome, Italy</p>
                         </div>
                     </div>
                     {/* Phrases List */}
                     <div className="divide-y divide-slate-100">
                         {phrases.map((item, i) => (
                             <div key={i} className="p-4 flex justify-between items-center hover:bg-slate-50 transition-colors">
                                 <div>
                                     <p className="font-medium text-slate-900 text-sm">{item.en}</p>
                                 </div>
                                 <div className="text-right">
                                     <p className="font-bold text-teal-600 text-sm">{item.id}</p>
                                     <p className="text-[10px] text-slate-400 italic">{item.pro}</p>
                                 </div>
                             </div>
                         ))}
                     </div>
                     <div className="p-3 bg-slate-50 text-center border-t border-slate-100">
                         <button className="text-xs font-bold text-slate-500 hover:text-teal-600 uppercase tracking-wide">View All Phrases</button>
                     </div>
                 </div>
            </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-100">
            <button className="w-full flex items-center justify-center space-x-2 py-3 text-rose-600 font-bold hover:bg-rose-50 rounded-xl transition-colors">
                <LogOutIcon className="h-5 w-5" />
                <span>Sign Out</span>
            </button>
        </div>

      </motion.div>
    </div>
  );
};
