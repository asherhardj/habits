import React from 'react';
import { Tab } from '../types';

interface TopBarProps {
  currentTab: Tab;
}

const AVATAR_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuBd6uPPpeSF4AElxba2BuombFA89KUiKOw3sq-aKAzUkmIYyoJyRZefoMRZKNR-K2_c4O2xIRNkFNqlhH7jFkDQE2dgKBTA7xWJwdN1k_A8nn1ogp82ns7iGjev70HzmPArV-h0EOHGgMiCVztiSPTW1Z1pxjJa1wpHPgfGmWxtbdeOEchtnviQsjk0yK13SazYwPyhGPUv6y-rKWrOaV-64AqavOdUO4ekUSmHBO871zuBOU-_nYvbrgBUg4iUFm2lVRkqZtdgfR-O";

export function TopBar({ currentTab }: TopBarProps) {
  return (
    <header className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-50 flex justify-between items-center px-6 h-16 bg-parchment/95 backdrop-blur-sm shadow-sm">
      <div className="flex items-center gap-3">
        <div className="relative w-10 h-10 rounded-full border-2 border-chocolate bg-card overflow-hidden flex-shrink-0 flex items-center justify-center shadow-[inset_0_2px_4px_rgba(61,43,31,0.1)]">
          <img 
            src={AVATAR_URL} 
            alt="Companion Avatar"
            className="w-full h-full object-cover"
          />
          {currentTab === 'stats' && (
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-chocolate rounded-full flex items-center justify-center text-white text-[10px] font-bold border border-white">L2</div>
          )}
        </div>
        <h1 className="text-2xl font-bold text-chocolate tracking-tight">Fitboy</h1>
      </div>
      
      <div className="flex items-center">
        {currentTab === 'arena' && (
           <div className="flex flex-col items-end">
             <span className="text-xs font-semibold text-chocolate">Lvl 1</span>
             <div className="flex items-center gap-2">
               <span className="text-xs font-bold text-chocolate">0 XP</span>
               <span className="w-1 h-1 rounded-full bg-border"></span>
               <span className="text-xs font-bold text-accent-red">0 Units</span>
             </div>
           </div>
        )}
        
        {(currentTab === 'stats' || currentTab === 'settings') && (
          <div className="text-xs text-chocolate font-bold bg-card px-3 py-1.5 rounded-full border border-border shadow-sm">
            1,250 XP • 50 Units
          </div>
        )}

        {currentTab === 'shop' && (
          <div className="flex items-center gap-1.5 bg-card border border-border px-3 py-1.5 rounded-full shadow-sm">
            <span className="text-accent-yellow font-bold text-sm">⛃</span>
            <span className="text-xs font-bold text-chocolate">125 Units</span>
          </div>
        )}
      </div>
    </header>
  );
}
