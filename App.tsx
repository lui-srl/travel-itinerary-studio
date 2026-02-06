
import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { Timeline } from './components/Timeline';
import { StageList } from './components/StageList';
import { StageDetail } from './components/StageDetail';
import { MapView } from './components/MapView';
import { TravelTools } from './components/TravelTools';
import { TripOverview } from './components/TripOverview';
import { CommandPalette } from './components/CommandPalette';
import { SettingsMenu } from './components/SettingsMenu';
import { itineraryData } from './data/itinerary';
import { Stage } from './types';
import { WifiOffIcon, GridIcon, ListIcon, MapPinIcon, ToolIcon, PlannerIcon, SearchIcon, LightningIcon, UserIcon } from './components/icons';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';

// --- Custom Virtual Router Hook ---
const useVirtualRouter = (initialRoute: string) => {
  const [route, setRoute] = useState(initialRoute);

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (event.state && event.state.view) {
        setRoute(event.state.view);
      } else {
        setRoute('feed'); 
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((newRoute: string) => {
    if (newRoute === route) return;
    try {
        window.history.pushState({ view: newRoute }, '');
    } catch (e) {
        // Ignore strict environment errors
    }
    setRoute(newRoute);
  }, [route]);

  useEffect(() => {
    try {
        window.history.replaceState({ view: route }, '');
    } catch (e) {}
  }, []);

  return { route, navigate };
};

const App: React.FC = () => {
  // --- PERSISTENT STATE ---
  const [stages, setStages] = useState<Stage[]>(() => {
      try {
          const saved = localStorage.getItem('indo_itinerary_v1');
          return saved ? JSON.parse(saved) : itineraryData;
      } catch (e) {
          return itineraryData;
      }
  });

  // Save to local storage whenever stages change
  useEffect(() => {
      localStorage.setItem('indo_itinerary_v1', JSON.stringify(stages));
  }, [stages]);

  const [selectedStageId, setSelectedStageId] = useState<number>(1);
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [direction, setDirection] = useState<number>(0);
  const [showTools, setShowTools] = useState<boolean>(false);
  const [showSearch, setShowSearch] = useState<boolean>(false);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  
  // Mobile Super FAB State
  const [fabOpen, setFabOpen] = useState(false);
  
  // Virtual Router
  const { route: viewMode, navigate: setViewMode } = useVirtualRouter('feed');

  // Offline detection
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const detailViewRef = useRef<HTMLElement>(null);

  const handleSelectStage = (id: number) => {
    const newDirection = id > selectedStageId ? 1 : -1;
    setDirection(newDirection);
    setSelectedStageId(id);
    
    if (viewMode === 'grid' || viewMode === 'planner') {
        setViewMode('feed');
    }
    
    if (detailViewRef.current) {
        detailViewRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleUpdateStage = (updatedStage: Stage) => {
    setStages(prev => prev.map(s => s.id === updatedStage.id ? updatedStage : s));
  };

  const handleSwipe = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) < 50) return;

    if (info.offset.x < 0) {
        if (selectedStageId < stages.length) {
            handleSelectStage(selectedStageId + 1);
        }
    } else {
        if (selectedStageId > 1) {
            handleSelectStage(selectedStageId - 1);
        }
    }
  };

  const selectedStage = useMemo(
    () => stages.find(stage => stage.id === selectedStageId) as Stage,
    [selectedStageId, stages]
  );
  
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.98,
      zIndex: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      zIndex: 1,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 }
      }
    },
    exit: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.98,
      zIndex: 0,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 }
      }
    })
  };

  // Keyboard shortcut for search
  useEffect(() => {
      const down = (e: KeyboardEvent) => {
          if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
              e.preventDefault();
              setShowSearch(prev => !prev);
          }
      }
      document.addEventListener('keydown', down);
      return () => document.removeEventListener('keydown', down);
  }, []);

  return (
    <>
    <div className="flex flex-col h-[100dvh] bg-slate-50 text-slate-900 overflow-hidden font-sans">
      
      <AnimatePresence>
        {!isOnline && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-amber-400 text-slate-900 text-center px-4 py-2 flex items-center justify-center text-xs font-bold shadow-md z-50"
          >
            <WifiOffIcon className="h-4 w-4 mr-2" />
            OFFLINE MODE ACTIVE
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSettings && <SettingsMenu onClose={() => setShowSettings(false)} />}
        {showTools && <TravelTools onClose={() => setShowTools(false)} />}
        {showSearch && <CommandPalette stages={stages} onSelectStage={handleSelectStage} onClose={() => setShowSearch(false)} />}
      </AnimatePresence>

      {/* ================= DESKTOP LAYOUT ================= */}
      <div className="hidden md:flex flex-row h-full max-w-[1800px] mx-auto w-full shadow-2xl overflow-hidden bg-white">
        
        <div className="w-80 lg:w-96 flex flex-col border-r border-slate-200 bg-slate-50/50 z-20">
            <div className="p-6 border-b border-slate-100 bg-white flex justify-between items-start">
                <div>
                    <h1 className="text-2xl font-extrabold tracking-tighter text-slate-900">
                    Indo Trip <span className="text-teal-600">2025</span>
                    </h1>
                    <p className="text-xs text-slate-500 font-mono mt-1">30 Days • Java, Bali, Lombok, Flores</p>
                </div>
                {/* Desktop Header Buttons */}
                <div className="flex space-x-1">
                    <button 
                         onClick={() => setShowSearch(true)} 
                         className="p-2 rounded-full text-slate-500 hover:bg-slate-100 transition-colors"
                         title="Search (Cmd+K)"
                    >
                        <SearchIcon className="h-5 w-5" />
                    </button>
                    
                    <button 
                        onClick={() => setShowTools(true)} 
                        className="p-2 rounded-full text-slate-500 hover:bg-slate-100 transition-colors"
                        title="Travel Tools"
                    >
                        <ToolIcon className="h-5 w-5" />
                    </button>

                    <button 
                         onClick={() => setShowSettings(true)} 
                         className="p-2 rounded-full text-slate-500 hover:bg-slate-100 transition-colors"
                         title="Profile & Settings"
                    >
                        <UserIcon className="h-5 w-5" />
                    </button>
                    
                    {/* Planner Button MOVED TO LAST POSITION */}
                    <button 
                        onClick={() => setViewMode(viewMode === 'planner' ? 'feed' : 'planner')} 
                        className={`p-2 rounded-full transition-colors ${viewMode === 'planner' ? 'text-teal-600 bg-teal-50' : 'text-slate-500 hover:bg-slate-100'}`}
                        title="Trip Overview"
                    >
                        <PlannerIcon className="h-5 w-5" />
                    </button>
                </div>
            </div>
            
            <div className="flex-grow overflow-y-auto custom-scrollbar">
                <StageList
                    stages={stages}
                    selectedStageId={selectedStageId}
                    onSelectStage={handleSelectStage}
                />
            </div>
        </div>

        <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-100/50">
            
            {viewMode === 'planner' ? (
                <div className="flex-grow overflow-hidden">
                    <TripOverview stages={stages} onSelectStage={handleSelectStage} />
                </div>
            ) : (
                <>
                    <div className="flex-shrink-0 bg-white border-b border-slate-200 shadow-sm z-10">
                        <Timeline 
                            stages={stages} 
                            selectedStageId={selectedStageId} 
                            onSelectStage={handleSelectStage} 
                        />
                    </div>

                    <section ref={detailViewRef} className="flex-grow overflow-y-auto relative custom-scrollbar">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={selectedStageId}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                                className="h-full"
                            >
                                <StageDetail stage={selectedStage} onUpdateStage={handleUpdateStage} />
                            </motion.div>
                        </AnimatePresence>
                    </section>
                </>
            )}
        </div>
      </div>

      {/* ================= MOBILE LAYOUT ================= */}
      <div className="md:hidden flex flex-col h-full w-full bg-slate-50 relative">
        
        <div className="flex-shrink-0 bg-white/90 backdrop-blur-xl border-b border-slate-200 z-30 sticky top-0">
             <div className="px-4 h-14 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                    <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
                        Indo <span className="text-teal-600">25</span>
                    </h1>
                </div>
                
                <div className="flex bg-slate-100 p-1 rounded-lg">
                     <button 
                        onClick={() => setViewMode('feed')}
                        className={`p-1.5 rounded-md transition-all ${viewMode === 'feed' ? 'bg-white shadow-sm text-teal-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <ListIcon className="h-4 w-4" />
                    </button>
                    <button 
                        onClick={() => setViewMode('planner')}
                        className={`p-1.5 rounded-md transition-all ${viewMode === 'planner' ? 'bg-white shadow-sm text-teal-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <PlannerIcon className="h-4 w-4" />
                    </button>
                    <button 
                        onClick={() => setViewMode('grid')}
                        className={`p-1.5 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-teal-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <GridIcon className="h-4 w-4" />
                    </button>
                    <button 
                        onClick={() => setViewMode('map')}
                        className={`p-1.5 rounded-md transition-all ${viewMode === 'map' ? 'bg-white shadow-sm text-teal-600' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                        <MapPinIcon className="h-4 w-4" />
                    </button>
                </div>
            </div>
            
            <motion.div 
                initial={false}
                animate={{ height: viewMode === 'feed' ? 'auto' : 0, opacity: viewMode === 'feed' ? 1 : 0 }}
                className="overflow-hidden border-t border-slate-50"
            >
                <Timeline 
                    stages={stages} 
                    selectedStageId={selectedStageId} 
                    onSelectStage={handleSelectStage} 
                />
            </motion.div>
        </div>

        <main className="flex-grow relative w-full overflow-hidden bg-white">
            <AnimatePresence mode="popLayout" custom={direction}>
                {viewMode === 'grid' ? (
                     <motion.div 
                        key="grid-view"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 overflow-y-auto p-4 pb-20 z-30 bg-slate-50 h-full w-full"
                    >
                        <div className="grid grid-cols-2 gap-3">
                            {stages.map(stage => (
                                <button
                                    key={stage.id}
                                    onClick={() => handleSelectStage(stage.id)}
                                    className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all ${selectedStageId === stage.id ? 'border-teal-500 ring-2 ring-teal-200' : 'border-transparent'}`}
                                >
                                    <img src={stage.imageUrl} className="absolute inset-0 w-full h-full object-cover" alt={stage.title} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-3 text-left">
                                        <span className="text-xs font-mono text-teal-300 mb-0.5">Chapter {stage.id}</span>
                                        <span className="text-sm font-bold text-white leading-tight">{stage.location}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                ) : viewMode === 'map' ? (
                    <motion.div
                        key="map-view"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 z-30 h-full w-full bg-white"
                    >
                        <MapView 
                            stages={stages} 
                            selectedStageId={selectedStageId} 
                            onSelectStage={handleSelectStage}
                            onViewDetails={() => setViewMode('feed')}
                        />
                    </motion.div>
                ) : viewMode === 'planner' ? (
                     <motion.div
                        key="planner-view"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 z-30 h-full w-full bg-slate-50"
                    >
                        <TripOverview stages={stages} onSelectStage={handleSelectStage} />
                    </motion.div>
                ) : (
                    <motion.div 
                        key={selectedStageId}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.2}
                        onDragEnd={handleSwipe}
                        className="absolute inset-0 h-full w-full bg-white overflow-y-auto no-scrollbar z-20"
                        style={{ willChange: 'transform' }}
                    >
                        <StageDetail stage={selectedStage} onUpdateStage={handleUpdateStage} />
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
        
        {/* === MOBILE SUPER FAB === */}
        <div className="md:hidden absolute bottom-6 right-6 z-50 flex flex-col items-end space-y-3 pointer-events-none">
            <AnimatePresence>
                {fabOpen && (
                    <>
                         <motion.button 
                            initial={{ opacity: 0, y: 10, scale: 0.8 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.8 }}
                            transition={{ delay: 0.15 }}
                            onClick={() => { setShowSearch(true); setFabOpen(false); }}
                            className="pointer-events-auto p-3 bg-white text-slate-600 rounded-full shadow-lg border border-slate-100 flex items-center justify-center"
                        >
                            <SearchIcon className="h-5 w-5" />
                        </motion.button>
                        
                        <motion.button 
                            initial={{ opacity: 0, y: 10, scale: 0.8 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.8 }}
                            transition={{ delay: 0.1 }}
                            onClick={() => { setShowTools(true); setFabOpen(false); }}
                            className="pointer-events-auto p-3 bg-white text-slate-600 rounded-full shadow-lg border border-slate-100 flex items-center justify-center"
                        >
                            <ToolIcon className="h-5 w-5" />
                        </motion.button>

                        <motion.button 
                            initial={{ opacity: 0, y: 10, scale: 0.8 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.8 }}
                            transition={{ delay: 0.05 }}
                            onClick={() => { setShowSettings(true); setFabOpen(false); }}
                            className="pointer-events-auto p-3 bg-white text-slate-600 rounded-full shadow-lg border border-slate-100 flex items-center justify-center"
                        >
                            <UserIcon className="h-5 w-5" />
                        </motion.button>
                    </>
                )}
            </AnimatePresence>
            <button 
                onClick={() => setFabOpen(!fabOpen)}
                className={`pointer-events-auto p-4 rounded-full shadow-xl transition-all duration-300 flex items-center justify-center ${fabOpen ? 'bg-slate-800 rotate-45' : 'bg-teal-500 hover:scale-105'}`}
            >
                <LightningIcon className={`h-6 w-6 ${fabOpen ? 'text-white' : 'text-white'}`} />
            </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default App;
