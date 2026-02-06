
import React, { useMemo, useRef, useEffect } from 'react';
import { Stage } from '../types';
import { SunnyIcon, CloudyIcon, PartlyCloudyIcon, RainIcon, StormIcon } from './icons';
import { motion } from 'framer-motion';

interface TimelineProps {
  stages: Stage[];
  selectedStageId: number;
  onSelectStage: (id: number) => void;
}

const WeatherIcon: React.FC<{ icon: string; className: string }> = ({ icon, className }) => {
  switch (icon) {
    case 'sunny': return <SunnyIcon className={className} />;
    case 'cloudy': return <CloudyIcon className={className} />;
    case 'partly-cloudy': return <PartlyCloudyIcon className={className} />;
    case 'rain': return <RainIcon className={className} />;
    case 'storm': return <StormIcon className={className} />;
    default: return <CloudyIcon className={className} />;
  }
};

export const Timeline: React.FC<TimelineProps> = ({ stages, selectedStageId, onSelectStage }) => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const activeItemRef = useRef<HTMLButtonElement>(null);

  const allDays = useMemo(() => {
    const days = [];
    const startDate = new Date(stages[0].dates.start + 'T00:00:00');
    const endDate = new Date(stages[stages.length - 1].dates.end + 'T00:00:00');
    
    let currentDate = new Date(startDate);
    while (currentDate <= endDate) {
      const stageForDay = stages.find(stage => {
        const stageStart = new Date(stage.dates.start + 'T00:00:00');
        const stageEnd = new Date(stage.dates.end + 'T00:00:00');
        return currentDate >= stageStart && currentDate <= stageEnd;
      });
      
      if (stageForDay) {
        days.push({
          date: new Date(currentDate),
          stage: stageForDay
        });
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }
    return days;
  }, [stages]);

  useEffect(() => {
    if (activeItemRef.current && timelineRef.current) {
      const timeline = timelineRef.current;
      const activeItem = activeItemRef.current;
      
      // Calculate center position
      const scrollOffset = activeItem.offsetLeft - (timeline.offsetWidth / 2) + (activeItem.offsetWidth / 2);
      
      timeline.scrollTo({
        left: scrollOffset,
        behavior: 'smooth'
      });
    }
  }, [selectedStageId]);

  return (
    <div className="relative bg-white">
        {/* Fades for scroll cues */}
        <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        
        <div ref={timelineRef} className="w-full overflow-x-auto no-scrollbar scroll-smooth py-2">
            <div className="flex space-x-2 px-4 min-w-max items-center">
                {allDays.map((day, index) => {
                const isSelected = day.stage.id === selectedStageId;
                const dayDate = day.date.getDate();
                const dayMonth = day.date.toLocaleString('en-US', { month: 'short' });
                
                return (
                    <motion.button
                        key={index}
                        ref={isSelected ? activeItemRef : null}
                        onClick={() => onSelectStage(day.stage.id)}
                        className={`relative flex-shrink-0 flex flex-col justify-center items-center transition-all duration-300 outline-none group rounded-xl border ${
                            isSelected 
                            ? 'w-14 h-16 bg-slate-900 text-white shadow-md z-10 scale-105 border-slate-900' 
                            : 'w-12 h-14 bg-slate-50 text-slate-400 border-slate-100 hover:border-slate-300'
                        }`}
                    >
                        <div className="text-[9px] font-bold uppercase tracking-wider opacity-70 leading-none mb-0.5">{dayMonth}</div>
                        <div className={`text-lg font-bold font-mono leading-none ${isSelected ? 'text-white' : 'text-slate-700'}`}>{dayDate}</div>
                        
                        {/* Weather Dot */}
                        <div className="mt-1">
                             <WeatherIcon icon={day.stage.weather.icon} className={`h-3 w-3 ${isSelected ? 'text-amber-400' : 'text-slate-300'}`} />
                        </div>
                        
                        {/* Stage Change Indicator (Small Dot) */}
                        {index > 0 && day.stage.id !== allDays[index - 1].stage.id && !isSelected && (
                            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 bg-teal-500 rounded-full border border-white"></span>
                        )}
                    </motion.button>
                );
                })}
            </div>
        </div>
    </div>
  );
};
