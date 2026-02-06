
import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CloseIcon, MapPinIcon, BedIcon } from './icons';
import { LocationAutocomplete } from './LocationAutocomplete';

interface EditContextModalProps {
  title?: string;
  dayName?: string; // Kept for backward compat, use title if provided
  currentLocation: string;
  currentAccommodation: string;
  locationLabel?: string;
  onSave: (location: string, accommodation: string, locationCoords?: { lat: number, lon: number }) => void;
  onClose: () => void;
}

export const EditDayModal: React.FC<EditContextModalProps> = ({ 
    title,
    dayName, 
    currentLocation, 
    currentAccommodation, 
    locationLabel = "Focus Area / Location",
    onSave, 
    onClose 
}) => {
  const [location, setLocation] = useState(currentLocation);
  const [accommodation, setAccommodation] = useState(currentAccommodation);
  const [coords, setCoords] = useState<{ lat: number, lon: number } | undefined>(undefined);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(location, accommodation, coords);
    onClose();
  };

  const displayTitle = title || `Edit ${dayName}`;

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        />
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="relative w-full max-w-sm bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col"
        >
          <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <div>
                <h2 className="font-bold text-lg text-slate-800">{displayTitle}</h2>
                <p className="text-xs text-slate-500">Update context details</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
              <CloseIcon className="h-5 w-5 text-slate-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            
            {/* Location Focus */}
            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center">
                    <MapPinIcon className="h-4 w-4 mr-1 text-teal-500" />
                    {locationLabel}
                </label>
                <LocationAutocomplete 
                    value={location}
                    onChange={(val, c) => {
                        setLocation(val);
                        if (c) setCoords(c);
                    }}
                    placeholder="e.g. Ubud Center, Seminyak"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium text-slate-900"
                />
                <p className="text-[10px] text-slate-400 mt-1">The primary location or area.</p>
            </div>

            {/* Accommodation */}
            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center">
                    <BedIcon className="h-4 w-4 mr-1 text-indigo-500" />
                    Overnight Stay
                </label>
                <LocationAutocomplete 
                    value={accommodation}
                    onChange={(val) => setAccommodation(val)}
                    placeholder="e.g. Mercure Batavia"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-slate-900"
                />
                <p className="text-[10px] text-slate-400 mt-1">Where are you sleeping tonight?</p>
            </div>

          </form>

          <div className="p-4 border-t border-slate-100 bg-white">
            <button 
                onClick={handleSubmit}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold transition-colors shadow-lg"
            >
                Save Changes
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};
