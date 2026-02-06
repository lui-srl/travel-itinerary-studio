
import React, { useMemo, useState } from 'react';
import { Stage, Booking, Activity } from '../types';
import { motion } from 'framer-motion';
import { TicketModal } from './TicketModal';
import { PlaneIcon, BedIcon, CarIcon, TicketIcon, WalletIcon, ChecklistIcon, CalendarIcon, ChartIcon, MapPinIcon, ShipIcon, BusIcon, TrainIcon, AlertTriangleIcon, CheckCircleIcon, LightningIcon, InfoIcon } from './icons';

interface TripOverviewProps {
  stages: Stage[];
  onSelectStage: (id: number) => void;
}

type AnalysisIssue = {
  type: 'error' | 'warning' | 'info';
  message: string;
  day?: string;
  stageId?: number;
  // If true, this is a stage-level issue (like inter-stage transport)
  isGlobalStageIssue?: boolean; 
};

const StatCard: React.FC<{ label: string; value: string | number; icon: React.ReactNode; color: string }> = ({ label, value, icon, color }) => (
    <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] flex items-center space-x-4 hover:scale-[1.02] transition-transform duration-300">
        <div className={`p-3 rounded-xl ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">{label}</p>
            <p className="text-2xl font-bold text-slate-900 tracking-tight">{value}</p>
        </div>
    </div>
);

const SmartAnalysisHeader: React.FC<{ count: number }> = ({ count }) => {
    if (count === 0) return (
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex items-center space-x-3 mb-6">
            <div className="bg-emerald-100 p-2 rounded-full"><CheckCircleIcon className="h-5 w-5 text-emerald-600" /></div>
            <div>
                <h4 className="font-bold text-emerald-900 text-sm">Perfectly Planned</h4>
                <p className="text-xs text-emerald-700">All stages have accommodation and transport connections linked.</p>
            </div>
        </div>
    );

    return (
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100 rounded-2xl p-4 mb-6 flex items-center justify-between shadow-sm">
             <div className="flex items-center space-x-3">
                <div className="bg-amber-100 p-2 rounded-full"><LightningIcon className="h-5 w-5 text-amber-600" /></div>
                <div>
                    <h4 className="font-bold text-slate-900 text-sm">Trip Insights</h4>
                    <p className="text-xs text-slate-600">Found {count} items to review in your schedule.</p>
                </div>
             </div>
        </div>
    )
};

export const TripOverview: React.FC<TripOverviewProps> = ({ stages, onSelectStage }) => {
    const [activeTab, setActiveTab] = useState<'schedule' | 'bookings' | 'packing'>('schedule');
    const [selectedBooking, setSelectedBooking] = useState<{ booking: Booking; stage: Stage } | null>(null);

    // --- CALCULATIONS & ANALYSIS ---
    const stats = useMemo(() => {
        const totalDuration = 30; // Could be calculated dynamically from date range
        const regions = new Set(stages.map(s => s.region));
        const totalCost = stages.reduce((acc, stage) => {
            return acc + stage.bookingDetails.reduce((bAcc, booking) => bAcc + (booking.costValue || 0), 0);
        }, 0);
        const totalFlights = stages.reduce((acc, s) => acc + s.bookingDetails.filter(b => b.type === 'FLIGHT').length, 0);

        return { duration: totalDuration, regionCount: regions.size, totalCost, totalFlights };
    }, [stages]);

    const analysisIssues = useMemo(() => {
        const issues: AnalysisIssue[] = [];

        stages.forEach((stage, sIdx) => {
            // 1. Accommodation Check
            stage.dailyPlan.forEach((day, dIdx) => {
                // Skip accommodation check for the very last day of the entire trip (departure day)
                const isLastDayOfTrip = sIdx === stages.length - 1 && dIdx === stage.dailyPlan.length - 1;
                
                if (!day.accommodation && !isLastDayOfTrip) {
                    issues.push({
                        type: 'error', 
                        message: `Missing accommodation.`,
                        day: day.day,
                        stageId: stage.id
                    });
                }

                // 2. Busy Check
                if (day.activities.length > 4) {
                    issues.push({
                        type: 'warning',
                        message: `Heavy schedule (${day.activities.length} items).`,
                        day: day.day,
                        stageId: stage.id
                    });
                }
            });

            // 3. Inter-stage Transport Check
            if (sIdx < stages.length - 1) {
                const nextStage = stages[sIdx + 1];
                // Look for transport in the last day of current stage or first day of next stage
                const lastDayActivities = stage.dailyPlan[stage.dailyPlan.length - 1].activities;
                const firstDayNextActivities = nextStage.dailyPlan[0].activities;
                
                const hasTransport = [...lastDayActivities, ...firstDayNextActivities].some(
                    a => a.type === 'FLIGHT' || a.type === 'TRANSPORT' || (a.metadata?.transportMode)
                );

                if (!hasTransport) {
                    issues.push({
                        type: 'error',
                        message: `No transport booked to ${nextStage.location}.`,
                        stageId: stage.id,
                        isGlobalStageIssue: true
                    });
                }
            }
        });

        return issues;
    }, [stages]);

    const allBookings = useMemo(() => {
        const flat: { booking: Booking; stage: Stage }[] = [];
        stages.forEach(stage => {
            stage.bookingDetails.forEach(booking => {
                flat.push({ booking, stage });
            });
        });
        return flat; 
    }, [stages]);

    // --- PACKING LIST LOGIC ---
    const detailedPackingList = useMemo(() => {
        const itemMap = new Map<string, { checked: boolean, locations: Set<string> }>();
        
        stages.forEach(stage => {
            stage.whatToPack.forEach(p => {
                const existing = itemMap.get(p.item);
                if (existing) {
                    existing.locations.add(stage.location);
                } else {
                    itemMap.set(p.item, { checked: p.checked, locations: new Set([stage.location]) });
                }
            });
        });

        return Array.from(itemMap.entries()).map(([item, data]) => ({
            item,
            checked: data.checked,
            locations: Array.from(data.locations)
        })).sort((a, b) => a.checked === b.checked ? 0 : a.checked ? 1 : -1);
    }, [stages]);

    const getBookingIcon = (type: string) => {
        switch(type) {
            case 'FLIGHT': return <PlaneIcon className="h-5 w-5" />;
            case 'HOTEL': return <BedIcon className="h-5 w-5" />;
            case 'TRANSPORT': return <CarIcon className="h-5 w-5" />;
            default: return <TicketIcon className="h-5 w-5" />;
        }
    };

    const getActivityIcon = (type: string, transportMode?: string) => {
        if (type === 'FLIGHT') return <PlaneIcon className="h-4 w-4 text-sky-600" />;
        if (type === 'HOTEL') return <BedIcon className="h-4 w-4 text-indigo-600" />;
        if (type === 'TRANSPORT') {
            switch(transportMode) {
                case 'BOAT': return <ShipIcon className="h-4 w-4 text-teal-600" />;
                case 'BUS': return <BusIcon className="h-4 w-4 text-teal-600" />;
                case 'TRAIN': return <TrainIcon className="h-4 w-4 text-teal-600" />;
                case 'FLIGHT': return <PlaneIcon className="h-4 w-4 text-sky-600" />;
                default: return <CarIcon className="h-4 w-4 text-teal-600" />;
            }
        }
        return <TicketIcon className="h-4 w-4 text-amber-600" />;
    }

    return (
        <div className="h-full overflow-y-auto bg-slate-50/50 p-4 pb-24 md:pb-8 custom-scrollbar">
            <div className="max-w-4xl mx-auto space-y-8">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pt-2">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Trip Overview</h1>
                        <p className="text-slate-500 mt-1 font-medium">Operational Dashboard • {stats.duration} Day Duration</p>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                    <StatCard label="Duration" value={`${stats.duration} Days`} icon={<CalendarIcon className="h-5 w-5 text-indigo-600" />} color="bg-indigo-100" />
                    <StatCard label="Regions" value={stats.regionCount} icon={<ChartIcon className="h-5 w-5 text-emerald-600" />} color="bg-emerald-100" />
                    <StatCard label="Budget Est." value={`€${stats.totalCost}`} icon={<WalletIcon className="h-5 w-5 text-amber-600" />} color="bg-amber-100" />
                    <StatCard label="Flights" value={stats.totalFlights} icon={<PlaneIcon className="h-5 w-5 text-sky-600" />} color="bg-sky-100" />
                </div>

                {/* Smart Analysis Header (Summary) */}
                <SmartAnalysisHeader count={analysisIssues.length} />

                {/* Tab System */}
                <div className="flex items-center space-x-1 bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm w-full md:w-auto overflow-x-auto no-scrollbar">
                    <button 
                        onClick={() => setActiveTab('schedule')}
                        className={`flex items-center space-x-2 py-2.5 px-6 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'schedule' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
                    >
                        <CalendarIcon className="h-4 w-4" />
                        <span>Schedule</span>
                    </button>
                    <button 
                        onClick={() => setActiveTab('bookings')}
                        className={`flex items-center space-x-2 py-2.5 px-6 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'bookings' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
                    >
                        <PlaneIcon className="h-4 w-4" />
                        <span>Bookings</span>
                    </button>
                    <button 
                        onClick={() => setActiveTab('packing')}
                        className={`flex items-center space-x-2 py-2.5 px-6 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'packing' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
                    >
                        <ChecklistIcon className="h-4 w-4" />
                        <span>Packing</span>
                    </button>
                </div>

                {/* Content Area */}
                <motion.div 
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                >
                    {/* SCHEDULE TAB */}
                    {activeTab === 'schedule' && (
                        <div className="relative pl-2 md:pl-4">
                            {/* Connector Line */}
                            <div className="absolute left-[8px] top-4 bottom-4 w-[2px] bg-slate-200" />

                            {stages.map((stage, sIdx) => {
                                // Find stage-level issues (e.g., missing transport to next stage)
                                const stageIssues = analysisIssues.filter(i => i.stageId === stage.id && i.isGlobalStageIssue);

                                return (
                                <div key={stage.id} className="relative pb-12">
                                    {/* Stage Node */}
                                    <div className="absolute -left-[1px] top-1.5 w-5 h-5 rounded-full bg-teal-500 border-[3px] border-slate-50 z-10 box-content shadow-sm" />
                                    
                                    <div className="pl-10 mb-8 cursor-pointer group" onClick={() => onSelectStage(stage.id)}>
                                        <h3 className="text-2xl font-bold text-slate-900 tracking-tight leading-none group-hover:text-teal-600 transition-colors">{stage.location}</h3>
                                        <p className="text-xs font-mono font-bold text-slate-400 mt-1 uppercase tracking-wider">{stage.dates.start} - {stage.dates.end}</p>
                                    </div>
                                    
                                    <div className="space-y-10">
                                        {stage.dailyPlan.map((day, dIdx) => {
                                            // Find day-specific issues
                                            const dayIssues = analysisIssues.filter(i => i.stageId === stage.id && i.day === day.day);

                                            return (
                                            <div key={dIdx} className="relative pl-10">
                                                {/* Day Bubble */}
                                                <div className="absolute left-[1px] top-0 flex items-center justify-center w-9 h-9 rounded-full bg-indigo-50 text-indigo-600 font-bold text-sm border-4 border-slate-50 z-10 shadow-sm">
                                                    {dIdx + 1}
                                                </div>
                                                
                                                <div className="flex items-center justify-between mb-4">
                                                    <h4 className="font-bold text-slate-800 text-lg">{day.day}</h4>
                                                    <button className="text-[10px] font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-full transition-colors">
                                                        + ADD
                                                    </button>
                                                </div>
                                                
                                                {/* Render Day Issues Inline */}
                                                {dayIssues.length > 0 && (
                                                    <div className="mb-3 space-y-2">
                                                        {dayIssues.map((issue, i) => (
                                                            <div key={i} className={`flex items-start p-2.5 rounded-lg border text-xs font-medium ${
                                                                issue.type === 'error' ? 'bg-rose-50 border-rose-100 text-rose-700' : 'bg-amber-50 border-amber-100 text-amber-700'
                                                            }`}>
                                                                <div className="shrink-0 mr-2 mt-0.5">
                                                                    {issue.type === 'error' ? <AlertTriangleIcon className="h-3.5 w-3.5" /> : <LightningIcon className="h-3.5 w-3.5" />}
                                                                </div>
                                                                <span>{issue.message}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}

                                                {day.activities.length === 0 ? (
                                                    <div className="text-sm text-slate-400 italic font-medium pl-1">
                                                        No activities planned
                                                    </div>
                                                ) : (
                                                    <div className="space-y-3">
                                                        {day.activities.map((act, aIdx) => (
                                                            <div key={aIdx} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex items-center gap-5 hover:shadow-md transition-shadow">
                                                                <div className="flex flex-col items-center min-w-[3rem] border-r border-slate-100 pr-4">
                                                                    <span className="font-mono text-sm font-bold text-slate-900">{act.time}</span>
                                                                    <span className="text-[10px] text-slate-400">{act.endTime}</span>
                                                                </div>
                                                                <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 text-slate-500">
                                                                    {getActivityIcon(act.type || 'ACTIVITY', act.metadata?.transportMode)}
                                                                </div>
                                                                <div className="font-bold text-slate-800 text-sm">{act.description}</div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        )})}

                                        {/* Render Stage Global Issues (Transport Gaps) at the end of the stage list */}
                                        {stageIssues.length > 0 && (
                                            <div className="relative pl-10 mt-6">
                                                <div className="flex items-center justify-between p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-800 shadow-sm">
                                                    <div className="flex items-center space-x-3">
                                                        <div className="p-1.5 bg-rose-200/50 rounded-lg">
                                                            <AlertTriangleIcon className="h-5 w-5 text-rose-600" />
                                                        </div>
                                                        <div className="text-sm font-bold">
                                                            Missing Connection
                                                            <span className="block text-xs font-normal opacity-90 mt-0.5">{stageIssues[0].message}</span>
                                                        </div>
                                                    </div>
                                                    <button className="text-[10px] font-bold bg-white border border-rose-200 px-3 py-1.5 rounded-lg shadow-sm hover:bg-rose-50 transition-colors text-rose-600">
                                                        Find Flights
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )})}
                        </div>
                    )}

                    {/* BOOKINGS TAB */}
                    {activeTab === 'bookings' && (
                        <div className="flex flex-col gap-3">
                            {allBookings.map(({ booking, stage }, idx) => (
                                <motion.div 
                                    key={idx}
                                    whileHover={{ scale: 1.005 }}
                                    whileTap={{ scale: 0.99 }}
                                    onClick={() => setSelectedBooking({ booking, stage })}
                                    className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-teal-400 hover:shadow-lg transition-all cursor-pointer flex items-center justify-between group"
                                >
                                    <div className="flex items-center space-x-4">
                                        <div className={`h-14 w-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm transition-colors ${
                                            booking.type === 'FLIGHT' ? 'bg-sky-50 text-sky-600 group-hover:bg-sky-100' :
                                            booking.type === 'HOTEL' ? 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100' :
                                            booking.type === 'TRANSPORT' ? 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100' : 'bg-amber-50 text-amber-600 group-hover:bg-amber-100'
                                        }`}>
                                            {getBookingIcon(booking.type)}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 text-base mb-1">{booking.item}</h4>
                                            <div className="flex items-center space-x-2">
                                                 <span className={`h-2 w-2 rounded-full ${
                                                     booking.type === 'FLIGHT' ? 'bg-sky-400' :
                                                     booking.type === 'HOTEL' ? 'bg-indigo-400' : 'bg-emerald-400'
                                                 }`} />
                                                 <p className="text-xs text-slate-500 font-medium">{stage.location}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right pl-4">
                                        <p className="font-mono font-bold text-slate-900 text-base">{booking.cost}</p>
                                        <div className="mt-1.5">
                                            <span className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                                                booking.status === 'PAID' ? 'bg-emerald-100 text-emerald-700' : 
                                                booking.status === 'TO PAY' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                                            }`}>
                                                {booking.status}
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}

                    {/* PACKING TAB */}
                    {activeTab === 'packing' && (
                        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                            <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                                <div className="flex items-center space-x-2">
                                    <div className="p-1.5 bg-teal-100 text-teal-600 rounded-lg">
                                         <ChecklistIcon className="h-5 w-5" />
                                    </div>
                                    <h3 className="font-bold text-sm text-slate-800 uppercase tracking-wider">Equipment Manifest</h3>
                                </div>
                                <span className="text-xs font-mono font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">
                                    {detailedPackingList.filter(i => i.checked).length} / {detailedPackingList.length} Checked
                                </span>
                            </div>
                            <div className="divide-y divide-slate-100">
                                {detailedPackingList.map((item, idx) => (
                                    <label key={idx} className="flex items-center p-5 hover:bg-slate-50 transition-colors cursor-pointer group">
                                        <div className="relative flex items-center justify-center">
                                            <input type="checkbox" defaultChecked={item.checked} className="peer h-6 w-6 cursor-pointer appearance-none rounded-lg border-2 border-slate-300 shadow-sm checked:border-teal-500 checked:bg-teal-500 transition-all" />
                                            <svg className="absolute w-4 h-4 pointer-events-none opacity-0 peer-checked:opacity-100 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="20 6 9 17 4 12"></polyline>
                                            </svg>
                                        </div>
                                        <div className="ml-5 flex-1">
                                            <span className={`block font-bold text-base transition-colors ${item.checked ? 'text-slate-400 line-through decoration-2 decoration-slate-200' : 'text-slate-800'}`}>
                                                {item.item}
                                            </span>
                                            {item.locations.length > 0 && (
                                                <p className="text-xs text-slate-400 mt-1 font-medium group-hover:text-teal-600 transition-colors">
                                                    {item.locations.length === 1 ? '1 location' : `${item.locations.length} locations`}
                                                </p>
                                            )}
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>

            <TicketModal 
                booking={selectedBooking?.booking || null} 
                stage={selectedBooking?.stage || null} 
                onClose={() => setSelectedBooking(null)} 
            />
        </div>
    );
};
