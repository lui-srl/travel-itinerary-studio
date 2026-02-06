
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface OnboardingProps {
  onComplete: () => void;
}

const Slide: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 1.05 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col items-center justify-center w-full max-w-md px-6 text-center z-10"
    >
        {children}
    </motion.div>
);

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [tripName, setTripName] = useState("");
  
  const handleNext = () => {
    setStep(prev => prev + 1);
  };

  const handleFinish = () => {
    // Simulate processing
    setTimeout(() => {
        onComplete();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-slate-900 flex items-center justify-center overflow-hidden">
        {/* Background Ambience */}
        <div className="absolute inset-0 opacity-40">
            <img 
                src="https://images.unsplash.com/photo-1596402184320-417e7178b2cd?q=80&w=2070&auto=format&fit=crop" 
                alt="Background" 
                className="w-full h-full object-cover blur-sm scale-110 animate-[kenburns_20s_ease-in-out_infinite_alternate]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/80 to-slate-900"></div>
        </div>

        <AnimatePresence mode="wait">
            {step === 0 && (
                <Slide key="step0">
                    <span className="inline-block p-3 rounded-full bg-teal-500/20 text-teal-400 mb-6 border border-teal-500/30">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
                        Discover the <br/><span className="text-teal-400">Emerald Equator</span>
                    </h1>
                    <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                        Design your perfect 30-day journey across Java, Bali, Lombok, and Flores.
                    </p>
                    <button 
                        onClick={handleNext}
                        className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-lg hover:bg-teal-50 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] active:scale-95"
                    >
                        Start Planning
                    </button>
                </Slide>
            )}

            {step === 1 && (
                <Slide key="step1">
                    <h2 className="text-3xl font-bold text-white mb-2">Name your Trip</h2>
                    <p className="text-slate-400 mb-8">Give your adventure a title.</p>
                    
                    <input 
                        type="text" 
                        placeholder="e.g. Indo Summer 2025" 
                        value={tripName}
                        onChange={(e) => setTripName(e.target.value)}
                        className="w-full bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-xl text-white placeholder-white/30 focus:outline-none focus:border-teal-500 focus:bg-white/15 transition-all text-center mb-8"
                    />
                    
                    <button 
                        onClick={handleNext}
                        disabled={!tripName}
                        className="px-8 py-4 bg-teal-500 text-white rounded-full font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-teal-400 transition-all"
                    >
                        Next Step
                    </button>
                </Slide>
            )}

            {step === 2 && (
                <Slide key="step2">
                    <h2 className="text-3xl font-bold text-white mb-2">Travel Style</h2>
                    <p className="text-slate-400 mb-8">What matters most to you?</p>
                    
                    <div className="grid grid-cols-2 gap-3 mb-10 w-full">
                        {['Nature & Wildlife', 'Culture & History', 'Surfing & Beach', 'Culinary'].map(tag => (
                            <button key={tag} className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/20 hover:border-teal-500/50 transition-all text-white text-sm font-medium">
                                {tag}
                            </button>
                        ))}
                    </div>
                    
                    <button 
                        onClick={() => setStep(3)}
                        className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-lg hover:bg-teal-50 transition-all"
                    >
                        Generate Itinerary
                    </button>
                </Slide>
            )}

            {step === 3 && (
                <Slide key="step3">
                    <div className="relative w-24 h-24 mb-8">
                         <svg className="animate-spin w-full h-full text-teal-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Building your experience...</h2>
                    <p className="text-slate-400 text-sm animate-pulse">Optimizing routes • Checking ferry schedules • Finding best local eats</p>
                    {/* Auto-advance logic is in useEffect normally, but here we simulated it on button click previously or can do it here */}
                    <div className="hidden">{setTimeout(handleFinish, 2000)}</div>
                </Slide>
            )}
        </AnimatePresence>
    </div>
  );
};
