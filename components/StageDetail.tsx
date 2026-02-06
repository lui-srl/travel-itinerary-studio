
import React, { useState } from 'react';
import { Stage, Booking, Activity, DailyPlan } from '../types';
import { Accordion } from './Accordion';
import { WeatherCard } from './WeatherCard';
import { CurrencyWidget } from './CurrencyWidget';
import { CalendarIcon, ChecklistIcon, FoodIcon, WalletIcon, MapIcon, PlaneIcon, BedIcon, TicketIcon, CarIcon, PlusIcon, MapPinIcon, ShipIcon, BusIcon, TrainIcon, ToolIcon, PencilIcon } from './icons';
import { motion, AnimatePresence } from 'framer-motion';
import { TicketModal } from './TicketModal';
import { AddActivityModal } from './AddActivityModal';
import { EditDayModal } from './EditDayModal';
import { FoodModal } from './FoodModal';

interface StageDetailProps {
  stage: Stage;
  onUpdateStage: (stage: Stage) => void;
}

export const StageDetail: React.FC<StageDetailProps> = ({ stage, onUpdateStage }) => {
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditDayModalOpen, setIsEditDayModalOpen] = useState(false);
  const [isEditStageModalOpen, setIsEditStageModalOpen] = useState(false);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(-1);
  const [selectedFood, setSelectedFood] = useState<any | null>(null);

  const handleOpenAddModal = (dayIndex: number) => {
    setSelectedDayIndex(dayIndex);
    setIsAddModalOpen(true);
  };

  const handleOpenEditDayModal = (dayIndex: number) => {
    setSelectedDayIndex(dayIndex);
    setIsEditDayModalOpen(true);
  };

  const handleSaveActivity = (newActivity: Activity) => {
    if (selectedDayIndex === -1) return;
    const updatedStage = JSON.parse(JSON.stringify(stage));
    const updatedActivities = updatedStage.dailyPlan[selectedDayIndex].activities;
    updatedActivities.push(newActivity);
    updatedActivities.sort((a: Activity, b: Activity) => a.time.localeCompare(b.time));
    onUpdateStage(updatedStage);
  };

  const handleUpdateDayContext = (locationLabel: string, accommodation: string) => {
      if (selectedDayIndex === -1) return;
      const updatedStage = JSON.parse(JSON.stringify(stage));
      updatedStage.dailyPlan[selectedDayIndex].locationLabel = locationLabel;
      updatedStage.dailyPlan[selectedDayIndex].accommodation = accommodation;
      onUpdateStage(updatedStage);
  };

  // Bulk update stage location and set default accommodation for all days in stage
  const handleUpdateStageContext = (newLocation: string, newAccommodation: string, newCoords?: { lat: number, lon: number }) => {
    const updatedStage = JSON.parse(JSON.stringify(stage));
    updatedStage.location = newLocation;
    
    // If coords are provided (from autocomplete), update them
    if (newCoords) {
        updatedStage.coords = newCoords;
    }
    
    // If accommodation is provided, update all days in this stage
    // This allows for quick "I'm staying at Hotel X for this whole leg" updates
    if (newAccommodation) {
        updatedStage.dailyPlan = updatedStage.dailyPlan.map((day: DailyPlan) => ({
            ...day,
            accommodation: newAccommodation
        }));
    }
    
    onUpdateStage(updatedStage);
  };

  const getDayContext = (dayStr: string, stageStartDate: string) => {
      const [day, month] = dayStr.split(' ');
      const monthMap: Record<string, string> = { 
          'Jan': '01', 'Feb': '02', 'Mar': '03', 'Apr': '04', 'May': '05', 'Jun': '06', 
          'Jul': '07', 'Aug': '08', 'Sep': '09', 'Oct': '10', 'Nov': '11', 'Dec': '12' 
      };
      const year = stageStartDate.split('-')[0];
      const monthNum = monthMap[month];
      if (day && monthNum) {
          return `${year}-${monthNum}-${day.padStart(2, '0')}`;
      }
      return stageStartDate;
  };

  if (!stage) return null;
  
  const openMap = () => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${stage.coords.lat},${stage.coords.lon}`, '_blank');
  };

  const totalEUR = stage.bookingDetails.reduce((acc, curr) => acc + (curr.costValue || 0), 0);

  const getBookingIcon = (type: string) => {
      switch(type) {
          case 'FLIGHT': return <PlaneIcon className="h-4 w-4" />;
          case 'HOTEL': return <BedIcon className="h-4 w-4" />;
          case 'TRANSPORT': return <CarIcon className="h-4 w-4" />;
          default: return <TicketIcon className="h-4 w-4" />;
      }
  }

  const getActivityIcon = (activity: Activity) => {
      if (activity.type === 'FLIGHT') return <PlaneIcon className="h-4 w-4" />;
      if (activity.type === 'HOTEL') return <BedIcon className="h-4 w-4" />;
      
      if (activity.type === 'TRANSPORT') {
          switch(activity.metadata?.transportMode) {
              case 'FLIGHT': return <PlaneIcon className="h-4 w-4" />;
              case 'BOAT': return <ShipIcon className="h-4 w-4" />;
              case 'BUS': return <BusIcon className="h-4 w-4" />;
              case 'TRAIN': return <TrainIcon className="h-4 w-4" />;
              default: return <CarIcon className="h-4 w-4" />;
          }
      }
      // Default for generic activity
      return <div className="h-2 w-2 rounded-full bg-slate-300" />;
  };

  return (
    <>
    <div className="min-h-full flex flex-col bg-white pb-10">
      {/* Hero Section */}
      <div className="relative h-64 md:h-96 flex-shrink-0 group">
        <img 
          src={stage.imageUrl} 
          alt={stage.location} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 p-6 md:p-8 text-white w-full z-10">
            <div className="flex items-center space-x-2 mb-3">
                <span className="px-2.5 py-0.5 bg-white/20 backdrop-blur-md rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest border border-white/10 shadow-sm">
                    Chapter {stage.id}
                </span>
                <span className="px-2.5 py-0.5 bg-teal-500/90 backdrop-blur-md rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest border border-teal-400/50 shadow-sm text-white">
                    {stage.region}
                </span>
            </div>
            {/* Clickable Title for Stage Edit */}
            <h1 
                onClick={() => setIsEditStageModalOpen(true)}
                className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-2 shadow-sm cursor-pointer hover:opacity-90 hover:scale-[1.01] transition-all origin-left flex items-center group/title"
            >
                {stage.location}
                <PencilIcon className="h-6 w-6 ml-3 opacity-0 group-hover/title:opacity-60 transition-opacity text-white/80" />
            </h1>
        </div>
      </div>

      {/* Content */}
      <div className="flex-grow px-4 md:px-8 py-8 space-y-8 -mt-6 relative z-10 bg-white rounded-t-[2rem] shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
        
        {/* Top Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4">
             <WeatherCard coords={stage.coords} staticWeather={stage.weather} />
             <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={openMap}
                className="w-full sm:w-auto px-6 py-4 bg-indigo-50 rounded-2xl text-indigo-600 hover:bg-indigo-100 transition-colors shadow-sm border border-indigo-100 flex items-center justify-center gap-3 sm:flex-col"
             >
                <MapIcon className="h-6 w-6 sm:h-8 sm:w-8" />
                <span className="text-[10px] font-extrabold uppercase tracking-widest">Open Map</span>
             </motion.button>
        </div>

        <Accordion title="Daily Schedule" icon={<CalendarIcon className="h-5 w-5 text-indigo-600"/>} defaultOpen>
          <div className="space-y-8 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-[2px] before:bg-indigo-50">
            {stage.dailyPlan.map((plan, idx) => (
              <div key={plan.day} className="relative pl-12 group/day">
                {/* Number Badge */}
                <div className="absolute left-0 top-0 h-10 w-10 rounded-full bg-white border-4 border-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs shadow-sm z-10">
                    {idx + 1}
                </div>
                
                {/* Day Header with Context */}
                <div className="flex items-start justify-between mb-4 pr-2">
                    <div>
                         <h4 className="font-bold text-slate-900 text-lg tracking-tight">{plan.day}</h4>
                         {/* Location Context Badges */}
                         <div className="flex flex-col gap-1 mt-1">
                             {/* Specific Location (if different from Stage or just emphasized) */}
                             <div className="flex items-center text-xs text-slate-600">
                                 <MapPinIcon className="h-3 w-3 mr-1.5 text-teal-500" />
                                 <span className="font-medium">{plan.locationLabel || stage.location}</span>
                             </div>
                             {/* Accommodation Context */}
                             {plan.accommodation && (
                                <div className="flex items-center text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md self-start border border-indigo-100">
                                     <BedIcon className="h-3 w-3 mr-1.5" />
                                     <span className="font-semibold">{plan.accommodation}</span>
                                </div>
                             )}
                         </div>
                    </div>

                    <div className="flex items-center space-x-1">
                        <button 
                            onClick={() => handleOpenEditDayModal(idx)}
                            className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
                            title="Edit Day Details"
                        >
                            <PencilIcon className="h-4 w-4" />
                        </button>
                        <button 
                            onClick={() => handleOpenAddModal(idx)}
                            className="p-1.5 rounded-full bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors flex items-center space-x-1"
                        >
                            <PlusIcon className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                {/* Activities List */}
                <ul className="space-y-4">
                  <AnimatePresence>
                  {plan.activities.map((activity, actIdx) => (
                    <motion.li 
                        key={actIdx} 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex group relative"
                    >
                      <div className="flex flex-col items-end w-20 flex-shrink-0 pt-0.5 mr-4">
                          <span className="font-mono text-xs font-bold text-slate-700">{activity.time}</span>
                          {activity.endTime && (
                             <span className="font-mono text-[10px] text-slate-400">{activity.endTime}</span>
                          )}
                          {/* Indicator if ends next day */}
                          {activity.metadata?.startDate && activity.metadata?.endDate && activity.metadata.startDate !== activity.metadata.endDate && (
                              <span className="text-[9px] text-amber-600 font-bold bg-amber-50 px-1 rounded mt-0.5">+1 Day</span>
                          )}
                      </div>
                      
                      <div className="flex-1 border-l-2 border-transparent group-hover:border-indigo-200 pl-4 transition-colors py-0.5">
                          {/* Categorized Visuals */}
                          <div className="flex items-start justify-between">
                             <div>
                                <p className={`text-sm leading-relaxed font-medium ${
                                    (activity.type === 'FLIGHT' || (activity.type === 'TRANSPORT' && activity.metadata?.transportMode === 'FLIGHT')) ? 'text-sky-700' :
                                    activity.type === 'HOTEL' ? 'text-indigo-700' : 'text-slate-800'
                                }`}>
                                    {activity.description}
                                </p>
                                
                                {/* Rich Metadata Display */}
                                {activity.metadata && (
                                    <div className="mt-1 flex flex-wrap gap-2">
                                        {activity.metadata.flightNumber && <span className="px-1.5 py-0.5 bg-sky-100 text-sky-700 text-[9px] font-bold rounded">{activity.metadata.flightNumber}</span>}
                                        {activity.metadata.bookingRef && <span className="px-1.5 py-0.5 bg-slate-100 text-slate-500 text-[9px] font-mono rounded">Ref: {activity.metadata.bookingRef}</span>}
                                        
                                        {(activity.metadata.address || activity.metadata.coordinates) && (
                                            <a 
                                                href={activity.metadata.coordinates 
                                                    ? `https://www.google.com/maps/search/?api=1&query=${activity.metadata.coordinates.lat},${activity.metadata.coordinates.lon}`
                                                    : activity.metadata.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activity.metadata.address)}` : '#'
                                                }
                                                target="_blank"
                                                rel="noreferrer"
                                                className="flex items-center text-[10px] text-slate-400 hover:text-indigo-600 transition-colors"
                                            >
                                                <MapPinIcon className="h-3 w-3 mr-1"/>
                                                {activity.metadata.address || "View on Map"}
                                            </a>
                                        )}
                                        
                                        {activity.metadata.notes && <p className="w-full text-[10px] text-slate-400 italic mt-0.5">{activity.metadata.notes}</p>}
                                    </div>
                                )}
                             </div>
                             
                             {/* Type Icon */}
                             <div className="text-slate-300">
                                 {getActivityIcon(activity)}
                             </div>
                          </div>
                      </div>
                    </motion.li>
                  ))}
                  </AnimatePresence>
                </ul>
              </div>
            ))}
          </div>
        </Accordion>
        
        <Accordion title="Budget & Wallet" icon={<WalletIcon className="h-5 w-5 text-emerald-600"/>}>
            <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-gradient-to-r from-emerald-50/80 to-teal-50/80 rounded-2xl border border-emerald-100/50 shadow-sm">
                    <div>
                        <p className="text-[10px] text-emerald-600 uppercase tracking-widest font-bold mb-1">Total Est. Cost</p>
                        <p className="text-3xl font-bold text-slate-900 tracking-tight">€{totalEUR}</p>
                    </div>
                    <CurrencyWidget eurAmount={totalEUR} />
                </div>

                <div className="grid grid-cols-1 gap-3">
                    {stage.bookingDetails.map((booking) => (
                        <motion.button
                            key={booking.id}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setSelectedBooking(booking)}
                            className="flex items-center p-3 rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-teal-300 transition-all text-left group"
                        >
                            <div className={`h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                                booking.type === 'FLIGHT' ? 'bg-sky-100 text-sky-600' :
                                booking.type === 'HOTEL' ? 'bg-indigo-100 text-indigo-600' :
                                booking.type === 'TRANSPORT' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                            }`}>
                                {getBookingIcon(booking.type)}
                            </div>
                            <div className="ml-3 flex-grow min-w-0">
                                <div className="flex justify-between items-baseline">
                                    <h4 className="font-bold text-slate-800 text-sm truncate pr-2 group-hover:text-teal-700 transition-colors">{booking.item}</h4>
                                    <span className="font-mono text-slate-500 text-xs">{booking.cost}</span>
                                </div>
                                <div className="flex justify-between items-center mt-1">
                                    <span className="text-xs text-slate-500 truncate">{booking.provider || booking.status}</span>
                                    <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                                        booking.status === 'PAID' ? 'bg-emerald-100 text-emerald-700' : 
                                        booking.status === 'TO PAY' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                                    }`}>
                                        {booking.status}
                                    </div>
                                </div>
                            </div>
                        </motion.button>
                    ))}
                </div>
            </div>
        </Accordion>

        <Accordion title="Packing List" icon={<ChecklistIcon className="h-5 w-5 text-teal-600"/>}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {stage.whatToPack.map(item => (
                    <label key={item.item} className="flex items-center p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer border border-slate-100 group">
                        <div className="relative flex items-center">
                            <input type="checkbox" defaultChecked={item.checked} className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-slate-300 shadow-sm checked:border-teal-500 checked:bg-teal-500 transition-all" />
                            <svg className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none opacity-0 peer-checked:opacity-100 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        </div>
                        <span className="ml-3 text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors">{item.item}</span>
                    </label>
                ))}
            </div>
        </Accordion>

        <Accordion title="Local Flavors" icon={<FoodIcon className="h-5 w-5 text-amber-600"/>}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {stage.foodSuggestions.map(food => (
              <button 
                key={food.name}
                onClick={() => setSelectedFood(food)}
                className="group flex flex-col p-4 bg-white rounded-xl border border-slate-200 hover:border-amber-300 hover:shadow-lg transition-all duration-300 text-left"
              >
                <div className="flex justify-between items-start">
                    <h4 className="font-bold text-slate-800 group-hover:text-amber-700 transition-colors">{food.name}</h4>
                </div>
                <p className="text-slate-500 text-xs mt-2 line-clamp-2">{food.description}</p>
              </button>
            ))}
          </div>
          {stage.localGems && (
             <div className="mt-6">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Hidden Gems</h4>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {stage.localGems.map(gem => (
                        <div key={gem.title} className="p-3 bg-indigo-50/50 rounded-xl border border-indigo-100">
                             <div className="flex items-center mb-1">
                                <span className="mr-2 text-indigo-500">✦</span>
                                <h5 className="font-bold text-sm text-indigo-900">{gem.title}</h5>
                             </div>
                             <p className="text-xs text-slate-600">{gem.description}</p>
                        </div>
                    ))}
                 </div>
             </div>
          )}
        </Accordion>
        
        <div className="h-8"></div>
      </div>
    </div>

    <TicketModal 
        booking={selectedBooking} 
        stage={stage} 
        onClose={() => setSelectedBooking(null)} 
    />
    
    {isAddModalOpen && selectedDayIndex !== -1 && (
        <AddActivityModal 
            day={stage.dailyPlan[selectedDayIndex].day}
            currentDate={getDayContext(stage.dailyPlan[selectedDayIndex].day, stage.dates.start)}
            onSave={handleSaveActivity}
            onClose={() => setIsAddModalOpen(false)}
        />
    )}

    {isEditDayModalOpen && selectedDayIndex !== -1 && (
        <EditDayModal
            dayName={stage.dailyPlan[selectedDayIndex].day}
            currentLocation={stage.dailyPlan[selectedDayIndex].locationLabel || stage.location}
            currentAccommodation={stage.dailyPlan[selectedDayIndex].accommodation || ""}
            locationLabel="Location"
            onSave={handleUpdateDayContext}
            onClose={() => setIsEditDayModalOpen(false)}
        />
    )}

    {isEditStageModalOpen && (
        <EditDayModal 
            title="Edit Stage Details"
            currentLocation={stage.location}
            currentAccommodation={stage.dailyPlan[0]?.accommodation || ""}
            locationLabel="Location"
            onSave={handleUpdateStageContext}
            onClose={() => setIsEditStageModalOpen(false)}
        />
    )}

    {selectedFood && (
        <FoodModal food={selectedFood} onClose={() => setSelectedFood(null)} />
    )}
    </>
  );
};
