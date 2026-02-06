
import React from 'react';
import { Stage } from '../types';

interface StageListProps {
  stages: Stage[];
  selectedStageId: number;
  onSelectStage: (id: number) => void;
}

export const StageList: React.FC<StageListProps> = ({ stages, selectedStageId, onSelectStage }) => {
  const formatDateRange = (start: string, end: string) => {
    const startDate = new Date(start + 'T00:00:00');
    const endDate = new Date(end + 'T00:00:00');
    const startDay = startDate.getDate();
    const endDay = endDate.getDate();
    const endMonth = endDate.toLocaleString('it-IT', { month: 'long' });
    return `${startDay} - ${endDay} ${endMonth}`;
  };

  return (
    <div className="bg-white h-full p-4">
      <h2 className="text-lg font-bold text-gray-800 mb-4 tracking-tight px-3">Travel Stages</h2>
      <ul className="space-y-1">
        {stages.map(stage => {
          const isSelected = selectedStageId === stage.id;
          return (
            <li key={stage.id}>
              <button
                onClick={() => onSelectStage(stage.id)}
                className={`w-full text-left p-3 rounded-lg transition-all duration-200 ease-in-out transform hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-teal-400 border-l-4 ${
                  isSelected ? 'bg-teal-50 border-teal-500' : 'border-transparent'
                }`}
              >
                <div className="flex items-start">
                  <span className={`font-mono font-bold text-xl mr-4 ${isSelected ? 'text-teal-600' : 'text-gray-400'}`}>
                    {stage.id.toString().padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className={`font-bold tracking-tight ${isSelected ? 'text-teal-900' : 'text-gray-800'}`}>{stage.location}</h3>
                    <p className={`text-sm ${isSelected ? 'text-teal-800' : 'text-gray-500'}`}>{stage.region}</p>
                    <p className={`text-xs font-mono mt-1 ${isSelected ? 'text-teal-700' : 'text-gray-400'}`}>
                      {formatDateRange(stage.dates.start, stage.dates.end)}
                    </p>
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
