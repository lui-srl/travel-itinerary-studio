
import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import { Stage } from '../types';
import { divIcon } from 'leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { SunnyIcon, CloudyIcon, RainIcon, StormIcon, PartlyCloudyIcon, ChevronDownIcon, MapPinIcon } from './icons';

// Fix for default Leaflet marker icon not loading correctly in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

interface MapViewProps {
  stages: Stage[];
  selectedStageId: number;
  onSelectStage: (id: number) => void;
  onViewDetails: () => void;
}

// --- Helper Component for Smooth Camera Animation ---
const MapController: React.FC<{ center: [number, number]; zoom: number; id: number }> = ({ center, zoom, id }) => {
  const map = useMap();
  
  useEffect(() => {
    map.flyTo(center, zoom, {
      duration: 2, // Cinematic slow fly
      easeLinearity: 0.25
    });
  }, [center, zoom, id, map]);

  return null;
};

const WeatherMiniIcon: React.FC<{ icon: string; className: string }> = ({ icon, className }) => {
    switch (icon) {
        case 'sunny': return <SunnyIcon className={className} />;
        case 'cloudy': return <CloudyIcon className={className} />;
        case 'rain': return <RainIcon className={className} />;
        case 'storm': return <StormIcon className={className} />;
        default: return <PartlyCloudyIcon className={className} />;
    }
};

export const MapView: React.FC<MapViewProps> = ({ stages, selectedStageId, onSelectStage, onViewDetails }) => {
  const selectedStage = stages.find(s => s.id === selectedStageId) || stages[0];
  const polylinePositions = stages.map(stage => [stage.coords.lat, stage.coords.lon] as [number, number]);

  // Logic for Next/Prev buttons on HUD
  const handleNext = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (selectedStageId < stages.length) onSelectStage(selectedStageId + 1);
  };
  const handlePrev = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (selectedStageId > 1) onSelectStage(selectedStageId - 1);
  };

  // Custom marker factory
  const createCustomIcon = (isSelected: boolean, id: number) => {
    const size = isSelected ? 40 : 24;
    const color = isSelected ? '#14b8a6' : '#64748b'; // Teal vs Slate
    const zIndex = isSelected ? 1000 : 100;
    
    return divIcon({
      className: 'custom-marker-container',
      html: `
        <div class="marker-pin ${isSelected ? 'active-pulse' : ''}" style="
          background-color: ${color};
          width: ${size}px;
          height: ${size}px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          border: ${isSelected ? '4px solid rgba(255,255,255,0.9)' : '2px solid white'};
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
        ">
          <span style="
            color: white; 
            font-weight: 800; 
            font-family: 'Plus Jakarta Sans'; 
            font-size: ${isSelected ? '16px' : '10px'};
          ">${id}</span>
        </div>
        ${isSelected ? '<div class="marker-ripple"></div>' : ''}
      `,
      iconSize: [size, size],
      iconAnchor: [size/2, size/2],
      zIndexOffset: zIndex
    });
  };

  return (
    <div className="h-full w-full relative group">
      
      {/* --- MAP LAYER --- */}
      <MapContainer 
        center={[selectedStage.coords.lat, selectedStage.coords.lon]} 
        zoom={11} // Starting zoom
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%', zIndex: 0, background: '#f8fafc' }}
        zoomControl={false}
      >
        <MapController center={[selectedStage.coords.lat, selectedStage.coords.lon]} zoom={10} id={selectedStageId} />
        
        <TileLayer
          attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        
        {/* Flight Path */}
        <Polyline 
            positions={polylinePositions} 
            pathOptions={{ 
                color: '#0f766e', // Teal 700
                weight: 3, 
                dashArray: '8, 12', 
                opacity: 0.4,
                lineCap: 'round'
            }} 
        />

        {stages.map((stage) => (
          <Marker 
            key={stage.id} 
            position={[stage.coords.lat, stage.coords.lon]}
            icon={createCustomIcon(stage.id === selectedStageId, stage.id)}
            eventHandlers={{
                click: () => onSelectStage(stage.id),
            }}
          >
            {/* Only show popup on hover for non-selected items, since HUD covers selected */}
          </Marker>
        ))}
      </MapContainer>

      {/* --- HUD OVERLAY (COMMAND CENTER) --- */}
      <div className="absolute bottom-0 left-0 right-0 p-4 z-[500] pointer-events-none flex justify-center">
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", damping: 20 }}
            className="pointer-events-auto w-full max-w-md bg-white/90 backdrop-blur-xl border border-white/50 shadow-2xl rounded-3xl p-4 md:p-5 flex items-center justify-between group/hud"
          >
             {/* Left: Navigation Controls */}
             <div className="flex items-center space-x-2">
                 <button 
                    onClick={handlePrev}
                    disabled={selectedStageId === 1}
                    className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center disabled:opacity-30 transition-colors"
                 >
                     <ChevronDownIcon className="h-5 w-5 rotate-90 text-slate-600" />
                 </button>
             </div>

             {/* Center: Stage Info (CLICKABLE) */}
             <div 
                onClick={onViewDetails}
                className="flex-1 px-4 text-center cursor-pointer active:scale-95 transition-transform"
             >
                 <div className="flex items-center justify-center space-x-2 mb-1">
                     <span className="px-2 py-0.5 rounded bg-teal-100 text-teal-800 text-[10px] font-bold uppercase tracking-wider border border-teal-200">
                        Stop {selectedStage.id}
                     </span>
                     <span className="flex items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        <WeatherMiniIcon icon={selectedStage.weather.icon} className="h-3 w-3 mr-1" />
                        {selectedStage.weather.temperature}
                     </span>
                 </div>
                 <h2 className="text-lg md:text-xl font-extrabold text-slate-900 leading-none">{selectedStage.location}</h2>
                 <div className="h-0 overflow-hidden group-hover/hud:h-5 transition-all duration-300">
                    <p className="text-[10px] text-teal-600 font-bold mt-1 uppercase tracking-widest opacity-0 group-hover/hud:opacity-100 transition-opacity delay-100">Tap for details</p>
                 </div>
             </div>

             {/* Right: Navigation Controls */}
             <div className="flex items-center space-x-2">
                 <button 
                    onClick={handleNext}
                    disabled={selectedStageId === stages.length}
                    className="w-10 h-10 rounded-full bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center disabled:opacity-30 transition-colors shadow-lg shadow-teal-900/20"
                 >
                     <ChevronDownIcon className="h-5 w-5 -rotate-90" />
                 </button>
             </div>
          </motion.div>
      </div>

      {/* --- TOP OVERLAY (STATS) --- */}
      <div className="absolute top-4 left-4 z-[500] pointer-events-none">
            <div className="bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/50 shadow-sm flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-700 uppercase tracking-widest">Live Satellite View</span>
            </div>
      </div>

    </div>
  );
};
