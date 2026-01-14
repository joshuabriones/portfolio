'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { 
  Sparkles,
  MapIcon,
  Pickaxe,
  Mountain,
  Flame,
  RefreshCw,
  ChevronDown,
} from 'lucide-react';

// Import Transitions
import { SplashScreen } from './components/transitions/SplashScreen';
import { DustStormTransition } from './components/transitions/DustStormTransition';

// Import Shared Components
import { KeyboardHint } from './components/shared/KeyboardHint';

// Import Sections
import { HomeSection } from './components/sections/HomeSection';
import { PathSection } from './components/sections/PathSection';
import { ForgeSection } from './components/sections/ForgeSection';
import { MonumentsSection } from './components/sections/MonumentsSection';
import { SignalSection } from './components/sections/SignalSection';

export default function App() {
  const containerRef = useRef(null);
  const { scrollXProgress } = useScroll({ container: containerRef, axis: "x" });
  
  const [activeIndex, setActiveIndex] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const isTransitioningRef = useRef(false);
  
  // Navigation Items Config
  const navItems = [
    { icon: Sparkles, label: "Origin" },
    { icon: MapIcon, label: "Path" },
    { icon: Pickaxe, label: "Forge" },
    { icon: Mountain, label: "Monuments" },
    { icon: Flame, label: "Signal" },
    { icon: RefreshCw, label: "Cycle" }
  ];

  const totalSections = navItems.length;

  const handleTransitionCover = () => {
    const container = containerRef.current as HTMLDivElement | null;
    if (container) {
      const actualTarget = activeIndex === 5 ? 0 : activeIndex;
      if (activeIndex === 5) setActiveIndex(0);

      container.scrollTo({
        left: actualTarget * window.innerWidth,
        behavior: 'auto'
      });
    }
    setTransitioning(false);
    setTimeout(() => {
        isTransitioningRef.current = false; 
    }, 500); 
  };

  const startTransitionTo = (index: number) => {
    if (isTransitioningRef.current) return;
    const targetIndex = Math.min(Math.max(index, 0), totalSections - 1);
    if (targetIndex === activeIndex) return;
    
    isTransitioningRef.current = true;
    setActiveIndex(targetIndex);
    setTransitioning(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        startTransitionTo(activeIndex + 1);
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        startTransitionTo(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);
  
  return (
    <div className="bg-[#0f0c08] selection:bg-orange-500/30 selection:text-orange-100 h-screen w-full overflow-hidden font-sans">
      
      {/* Splash Screen */}
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      {/* Cinematic Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 z-50 origin-left bg-gradient-to-r from-[#8c6b4a] via-[#d4b483] to-[#8c6b4a]"
        style={{ scaleX: scrollXProgress }}
      />
      
      <KeyboardHint />

      {/* Nav Dots -> Replaced with Rune Navigation */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-8 hidden lg:flex items-center">
          {/* Connecting Line */}
          <div className="absolute top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#3d3228] to-transparent -z-10" />
          
          {navItems.map((item, i) => {
              const Icon = item.icon;
              const isActive = i === activeIndex;
              
              return (
                  <div 
                      key={i} 
                      className="relative group cursor-pointer flex items-center justify-center"
                      onClick={() => startTransitionTo(i)}
                  >
                      {/* Label Tooltip */}
                      <span className={`absolute right-12 text-xs font-serif tracking-widest uppercase transition-all duration-300 ${isActive ? 'text-orange-400 opacity-100 translate-x-0' : 'text-[#8c7b6c] opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0'}`}>
                          {item.label}
                      </span>

                      {/* Rune Container */}
                      <motion.div 
                          animate={{ 
                              scale: isActive ? 1.2 : 1,
                              borderColor: isActive ? "rgba(249, 115, 22, 0.8)" : "rgba(61, 50, 40, 0.5)",
                              backgroundColor: isActive ? "#1c1917" : "transparent"
                          }}
                          className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-colors duration-500 relative z-10 ${isActive ? 'shadow-[0_0_15px_rgba(234,88,12,0.3)]' : 'hover:border-orange-500/30'}`}
                      >
                          <Icon 
                              size={16} 
                              className={`transition-colors duration-300 ${isActive ? 'text-orange-500' : 'text-[#5c4d3c] group-hover:text-[#8c7b6c]'}`} 
                          />
                      </motion.div>

                      {/* Active Indicator Dot */}
                      {isActive && (
                          <motion.div 
                              layoutId="active-rune-glow"
                              className="absolute inset-0 bg-orange-500/20 rounded-full blur-md -z-10"
                              transition={{ duration: 0.5 }}
                          />
                      )}
                  </div>
              )
          })}
      </div>

      {/* Unified Dust Transition */}
      <AnimatePresence mode="wait">
        {transitioning && (
             <motion.div key="curtain" className="fixed inset-0 z-[100]" exit={{ opacity: 0 }}>
                 <DustStormTransition onCover={handleTransitionCover} />
             </motion.div>
        )}
      </AnimatePresence>

      {/* Main Horizontal Container */}
      <div 
        ref={containerRef} 
        className="flex flex-row h-full w-full overflow-hidden no-scrollbar"
      >
        <HomeSection enableAnimations={!showSplash} />
        <PathSection />
        <ForgeSection />
        <MonumentsSection />
        <SignalSection />
        
        {/* Loop Footer */}
        <footer className="w-screen h-screen flex items-center justify-center bg-[#0f0c08] text-[#8c7b6c] text-xs font-serif uppercase tracking-widest flex-shrink-0">
             <div className="text-center">
                <RefreshCw className="mx-auto mb-4 animate-spin-slow text-[#d4b483]" />
                THE CYCLE RENEWS...
             </div>
        </footer>
      </div>
    </div>
  );
}
