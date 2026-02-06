
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Booking, Stage } from '../types';
import { CloseIcon, PlaneIcon, BedIcon, CarIcon, TicketIcon, MapIcon } from './icons';

interface TicketModalProps {
  booking: Booking | null;
  stage: Stage | null;
  onClose: () => void;
}

export const TicketModal: React.FC<TicketModalProps> = ({ booking, stage, onClose }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!booking || !stage) return null;

  const getIcon = () => {
    switch (booking.type) {
      case 'FLIGHT': return <PlaneIcon className="h-8 w-8 text-sky-500" />;
      case 'HOTEL': return <BedIcon className="h-8 w-8 text-indigo-500" />;
      case 'TRANSPORT': return <CarIcon className="h-8 w-8 text-emerald-500" />;
      default: return <TicketIcon className="h-8 w-8 text-amber-500" />;
    }
  };

  const openMaps = () => {
    if (booking.address) {
        window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(booking.address)}`, '_blank');
    }
  };

  // We use a Portal to render the modal outside the main App DOM hierarchy.
  // This solves z-index and transform issues on mobile devices where parent containers
  // might restrict the fixed positioning.
  const modalContent = (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 font-sans">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
        />
        <motion.div
          initial={{ y: '100%', opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: '100%', opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] overflow-y-auto no-scrollbar"
        >
          {/* Header / "Top" of Ticket */}
          <div className={`h-32 relative flex items-center justify-center shrink-0 ${
            booking.type === 'FLIGHT' ? 'bg-sky-100' :
            booking.type === 'HOTEL' ? 'bg-indigo-100' :
            booking.type === 'TRANSPORT' ? 'bg-emerald-100' : 'bg-amber-100'
          }`}>
            <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-white/50 rounded-full hover:bg-white transition-colors z-10">
                <CloseIcon className="h-5 w-5 text-slate-600" />
            </button>
            <div className="bg-white p-4 rounded-2xl shadow-sm">
                {getIcon()}
            </div>
            {/* Perforated Line Effect */}
            <div className="absolute -bottom-3 left-0 w-full h-6 bg-white rounded-[50%] scale-x-[1.2]" />
          </div>

          {/* Content */}
          <div className="px-8 pt-6 pb-10 bg-white text-center">
             <h3 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{booking.type} TICKET</h3>
             <h2 className="text-2xl font-bold text-slate-900 leading-tight mb-1">{booking.item}</h2>
             <p className="text-slate-500 font-mono text-sm mb-6">{booking.provider || 'Confirmed Booking'}</p>

             <div className="grid grid-cols-2 gap-4 text-left bg-slate-50 p-4 rounded-xl border border-slate-100 mb-6">
                 <div>
                     <p className="text-[10px] text-slate-400 uppercase font-bold">Date</p>
                     <p className="font-medium text-slate-800">{stage.dates.start}</p>
                 </div>
                 <div>
                     <p className="text-[10px] text-slate-400 uppercase font-bold">Confirmation</p>
                     <p className="font-mono font-bold text-slate-900 break-all">{booking.confirmationCode || 'N/A'}</p>
                 </div>
                 {booking.seat && (
                    <div>
                        <p className="text-[10px] text-slate-400 uppercase font-bold">Seat</p>
                        <p className="font-bold text-xl text-slate-900">{booking.seat}</p>
                    </div>
                 )}
                 {booking.gate && (
                    <div>
                        <p className="text-[10px] text-slate-400 uppercase font-bold">Gate</p>
                        <p className="font-bold text-xl text-slate-900">{booking.gate}</p>
                    </div>
                 )}
                  {booking.time && (
                    <div>
                        <p className="text-[10px] text-slate-400 uppercase font-bold">Time</p>
                        <p className="font-medium text-slate-800">{booking.time}</p>
                    </div>
                 )}
             </div>

             {booking.address && (
                 <button onClick={openMaps} className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-xl transition-colors mb-6">
                     <MapIcon className="h-4 w-4" />
                     <span className="text-sm font-bold">Get Directions</span>
                 </button>
             )}

             {booking.notes && (
                 <div className="text-left text-xs text-amber-700 bg-amber-50 p-3 rounded-lg mb-6 border border-amber-100">
                     <strong>Note:</strong> {booking.notes}
                 </div>
             )}

             {/* Fake Barcode */}
             <div className="opacity-60">
                 <div className="h-12 w-full bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Code_39_barcode.svg/1200px-Code_39_barcode.svg.png')] bg-center bg-cover bg-no-repeat" />
                 <p className="text-[9px] text-slate-400 mt-2 font-mono tracking-[0.5em]">9983210045</p>
             </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );

  return mounted ? createPortal(modalContent, document.body) : null;
};
