
import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Stage } from '../types';
import { SearchIcon, CloseIcon, MapPinIcon, PlaneIcon, BedIcon, TicketIcon, CarIcon } from './icons';

interface CommandPaletteProps {
  stages: Stage[];
  onSelectStage: (id: number) => void;
  onClose: () => void;
}

type SearchResult = {
  type: 'STAGE' | 'BOOKING' | 'ACTIVITY';
  label: string;
  subLabel: string;
  id: number;
  icon: React.ReactNode;
};

export const CommandPalette: React.FC<CommandPaletteProps> = ({ stages, onSelectStage, onClose }) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query) return [];
    const lowerQ = query.toLowerCase();
    const hits: SearchResult[] = [];

    stages.forEach(stage => {
      // 1. Search Stages
      if (stage.title.toLowerCase().includes(lowerQ) || stage.location.toLowerCase().includes(lowerQ)) {
        hits.push({
          type: 'STAGE',
          label: stage.location,
          subLabel: stage.title,
          id: stage.id,
          icon: <MapPinIcon className="h-4 w-4 text-teal-500" />
        });
      }

      // 2. Search Bookings
      stage.bookingDetails.forEach(booking => {
        if (booking.item.toLowerCase().includes(lowerQ) || booking.type.toLowerCase().includes(lowerQ)) {
            let icon = <TicketIcon className="h-4 w-4 text-amber-500" />;
            if (booking.type === 'FLIGHT') icon = <PlaneIcon className="h-4 w-4 text-sky-500" />;
            if (booking.type === 'HOTEL') icon = <BedIcon className="h-4 w-4 text-indigo-500" />;
            if (booking.type === 'TRANSPORT') icon = <CarIcon className="h-4 w-4 text-emerald-500" />;
            
            hits.push({
                type: 'BOOKING',
                label: booking.item,
                subLabel: `${stage.location} • ${booking.type}`,
                id: stage.id,
                icon
            });
        }
      });

      // 3. Search Activities
      stage.dailyPlan.forEach(day => {
        day.activities.forEach(act => {
          if (act.description.toLowerCase().includes(lowerQ)) {
             hits.push({
               type: 'ACTIVITY',
               label: act.description,
               subLabel: `${stage.location} • ${day.day}`,
               id: stage.id,
               icon: <div className="h-2 w-2 rounded-full bg-slate-400" />
             });
          }
        });
      });
    });

    return hits.slice(0, 10); // Limit results
  }, [query, stages]);

  const handleSelect = (id: number) => {
    onSelectStage(id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-start justify-center pt-[20vh] px-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
      />
      
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: -20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: -20 }}
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[60vh]"
      >
        <div className="flex items-center px-4 py-4 border-b border-slate-100">
            <SearchIcon className="h-5 w-5 text-slate-400 mr-3" />
            <input 
                autoFocus
                type="text" 
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search trip..."
                className="flex-1 text-lg placeholder-slate-400 text-slate-900 focus:outline-none bg-transparent"
            />
            <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-lg">
                <span className="text-xs font-bold text-slate-400 px-1.5 border border-slate-200 rounded">ESC</span>
            </button>
        </div>

        <div className="overflow-y-auto custom-scrollbar p-2">
            {results.length === 0 && query ? (
                <div className="text-center py-8 text-slate-400 text-sm">No results found.</div>
            ) : results.length === 0 && !query ? (
                <div className="text-center py-8 text-slate-400 text-xs">Type to search Bookings, Stages, or Activities</div>
            ) : (
                <ul className="space-y-1">
                    {results.map((hit, i) => (
                        <li key={i}>
                            <button 
                                onClick={() => handleSelect(hit.id)}
                                className="w-full flex items-center p-3 hover:bg-slate-50 rounded-xl text-left transition-colors group"
                            >
                                <div className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:shadow-sm transition-all border border-transparent group-hover:border-slate-200">
                                    {hit.icon}
                                </div>
                                <div className="ml-3 min-w-0">
                                    <p className="text-sm font-bold text-slate-800 truncate">{hit.label}</p>
                                    <p className="text-xs text-slate-400 truncate">{hit.subLabel}</p>
                                </div>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
      </motion.div>
    </div>
  );
};
