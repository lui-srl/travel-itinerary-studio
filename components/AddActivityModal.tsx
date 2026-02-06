
import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, ActivityType, TransportMode } from '../types';
import { CloseIcon, PlaneIcon, BedIcon, CarIcon, TicketIcon, ShipIcon, BusIcon, TrainIcon } from './icons';
import { LocationAutocomplete } from './LocationAutocomplete';

interface AddActivityModalProps {
  day: string; // Display string like "30 Jul"
  currentDate: string; // ISO string YYYY-MM-DD for defaults
  onSave: (activity: Activity) => void;
  onClose: () => void;
}

export const AddActivityModal: React.FC<AddActivityModalProps> = ({ day, currentDate, onSave, onClose }) => {
  const [type, setType] = useState<ActivityType>('ACTIVITY');
  const [description, setDescription] = useState('');
  
  // Date & Time State
  const [startDate, setStartDate] = useState(currentDate);
  const [endDate, setEndDate] = useState(currentDate);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  
  // Metadata fields
  const [transportMode, setTransportMode] = useState<TransportMode>('CAR');
  const [coords, setCoords] = useState<{lat: number, lon: number} | undefined>(undefined);
  
  const [bookingRef, setBookingRef] = useState('');
  const [cost, setCost] = useState('');
  const [flightNumber, setFlightNumber] = useState('');
  const [seat, setSeat] = useState('');
  const [gate, setGate] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [provider, setProvider] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description) return;

    const activity: Activity = {
      time: startTime || "00:00", // Default for sorting
      endTime: endTime || undefined,
      description,
      type,
      metadata: {
        bookingRef: bookingRef || undefined,
        cost: cost || undefined,
        flightNumber: flightNumber || undefined,
        seat: seat || undefined,
        gate: gate || undefined,
        address: address || undefined,
        notes: notes || undefined,
        provider: provider || undefined,
        transportMode: type === 'TRANSPORT' ? transportMode : undefined,
        coordinates: coords,
        startDate: startDate,
        endDate: endDate
      }
    };

    onSave(activity);
    onClose();
  };

  const types: { id: ActivityType, label: string, icon: React.ReactNode }[] = [
    { id: 'ACTIVITY', label: 'Activity', icon: <TicketIcon className="h-5 w-5" /> },
    { id: 'TRANSPORT', label: 'Transport', icon: <CarIcon className="h-5 w-5" /> },
    { id: 'HOTEL', label: 'Hotel', icon: <BedIcon className="h-5 w-5" /> },
    { id: 'FLIGHT', label: 'Flight', icon: <PlaneIcon className="h-5 w-5" /> },
  ];

  const transportModes: { id: TransportMode, label: string, icon: React.ReactNode }[] = [
      { id: 'FLIGHT', label: 'Flight', icon: <PlaneIcon className="h-4 w-4" /> },
      { id: 'CAR', label: 'Car/Taxi', icon: <CarIcon className="h-4 w-4" /> },
      { id: 'BUS', label: 'Bus', icon: <BusIcon className="h-4 w-4" /> },
      { id: 'BOAT', label: 'Boat', icon: <ShipIcon className="h-4 w-4" /> },
      { id: 'TRAIN', label: 'Train', icon: <TrainIcon className="h-4 w-4" /> },
      { id: 'OTHER', label: 'Other', icon: <TicketIcon className="h-4 w-4" /> },
  ];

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
          className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
        >
          <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <div>
                <h2 className="font-bold text-lg text-slate-800">Add to {day}</h2>
                <p className="text-xs text-slate-500">Create a new schedule item</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
              <CloseIcon className="h-5 w-5 text-slate-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 overflow-y-auto custom-scrollbar space-y-6">
            
            {/* Type Selector */}
            <div className="grid grid-cols-4 gap-2">
                {types.map(t => (
                    <button
                        key={t.id}
                        type="button"
                        onClick={() => setType(t.id)}
                        className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${type === t.id ? 'bg-slate-900 text-white border-slate-900 shadow-md transform scale-105' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}
                    >
                        <div className="mb-1">{t.icon}</div>
                        <span className="text-[10px] font-bold uppercase whitespace-nowrap">{t.label}</span>
                    </button>
                ))}
            </div>

            {/* Transport Mode Sub-Selector */}
            {type === 'TRANSPORT' && (
                <div className="p-3 bg-sky-50 rounded-xl border border-sky-100">
                    <label className="block text-[10px] font-bold text-sky-700 uppercase mb-2">Select Mode</label>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                        {transportModes.map(m => (
                            <button
                                key={m.id}
                                type="button"
                                onClick={() => setTransportMode(m.id)}
                                className={`flex flex-col items-center p-2 rounded-lg transition-colors ${transportMode === m.id ? 'bg-white shadow-sm text-sky-700 font-bold' : 'hover:bg-sky-100 text-sky-600'}`}
                            >
                                {m.icon}
                                <span className="text-[9px] mt-1">{m.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Core Info */}
            <div className="space-y-4">
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                        {type === 'HOTEL' ? 'Hotel Name' : 'Description'}
                    </label>
                    
                    <LocationAutocomplete 
                        value={description}
                        onChange={(val, c) => {
                            setDescription(val); 
                            if(c) {
                                setCoords(c);
                                setAddress(val); 
                            }
                        }}
                        placeholder={type === 'TRANSPORT' ? (transportMode === 'FLIGHT' ? 'Flight to...' : 'Transfer to...') : "Start typing to search..."}
                    />
                </div>
                
                {/* DATE & TIME LOGIC PER CATEGORY */}
                <div className="grid grid-cols-2 gap-4">
                    {/* START */}
                    <div>
                         <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                            {type === 'HOTEL' ? 'Check-in Date' : 'From / Start'}
                         </label>
                         <input 
                            type="date" 
                            required
                            value={startDate}
                            onChange={e => setStartDate(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 mb-2"
                         />
                         {type !== 'HOTEL' && (
                             <input 
                                type="time" 
                                value={startTime}
                                onChange={e => setStartTime(e.target.value)}
                                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                                placeholder="Time"
                             />
                         )}
                    </div>

                    {/* END */}
                    <div>
                         <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                            {type === 'HOTEL' ? 'Check-out Date' : 'To / End'}
                         </label>
                         <input 
                            type="date" 
                            required
                            value={endDate}
                            onChange={e => setEndDate(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 mb-2"
                         />
                         {type !== 'HOTEL' && (
                             <input 
                                type="time" 
                                value={endTime}
                                onChange={e => setEndTime(e.target.value)}
                                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                                placeholder="Time"
                             />
                         )}
                    </div>
                </div>
            </div>

            {/* Dynamic Fields Section */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center">
                    {type} Details
                </h3>

                {/* 1. TRANSPORT SPECIFICS */}
                {type === 'TRANSPORT' && (
                     <div className="grid grid-cols-2 gap-4">
                        <input 
                            type="text" 
                            value={provider} 
                            onChange={e => setProvider(e.target.value)} 
                            placeholder={transportMode === 'FLIGHT' ? "Airline" : "Provider"} 
                            className="w-full p-2 rounded-lg border border-slate-200 text-sm" 
                        />
                        <input 
                            type="text" 
                            value={gate} 
                            onChange={e => setGate(e.target.value)} 
                            placeholder={transportMode === 'FLIGHT' ? "Gate" : transportMode === 'BOAT' ? "Dock" : "Platform"} 
                            className="w-full p-2 rounded-lg border border-slate-200 text-sm" 
                        />
                        <input 
                            type="text" 
                            value={seat} 
                            onChange={e => setSeat(e.target.value)} 
                            placeholder="Seat" 
                            className="w-full p-2 rounded-lg border border-slate-200 text-sm" 
                        />
                        {transportMode === 'FLIGHT' && (
                            <input 
                                type="text" 
                                value={flightNumber} 
                                onChange={e => setFlightNumber(e.target.value)} 
                                placeholder="Flight No." 
                                className="w-full p-2 rounded-lg border border-slate-200 text-sm" 
                            />
                        )}
                     </div>
                )}

                {/* 2. ADDRESS (Hotel, Activity) */}
                {(type === 'HOTEL' || type === 'ACTIVITY') && (
                    <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Full Address / Location</label>
                        <input type="text" value={address} onChange={e => setAddress(e.target.value)} className="w-full p-2 rounded-lg border border-slate-200 text-sm" />
                    </div>
                )}

                {/* 3. BOOKING REF & COST */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Booking Ref</label>
                        <input type="text" value={bookingRef} onChange={e => setBookingRef(e.target.value)} className="w-full p-2 rounded-lg border border-slate-200 text-sm font-mono" placeholder="XYZ123" />
                    </div>
                    <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Cost</label>
                        <input type="text" value={cost} onChange={e => setCost(e.target.value)} className="w-full p-2 rounded-lg border border-slate-200 text-sm" placeholder="€0.00" />
                    </div>
                </div>
                
                {/* 4. NOTES (Always visible) */}
                <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Notes</label>
                    <textarea 
                        value={notes} 
                        onChange={e => setNotes(e.target.value)} 
                        placeholder="Add specific instructions..."
                        className="w-full p-2 rounded-lg border border-slate-200 text-sm h-20 resize-none"
                    />
                </div>
            </div>

          </form>

          <div className="p-4 border-t border-slate-100 bg-white">
            <button 
                onClick={handleSubmit}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold transition-colors shadow-lg"
            >
                Add Activity
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};
