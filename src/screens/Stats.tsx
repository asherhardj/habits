import React from 'react';
import { ArrowRight, Star, TrendingUp, Flame } from 'lucide-react';

const LVL1_DOG = "https://lh3.googleusercontent.com/aida-public/AB6AXuD1aFbfkc9YxzrUXnqF3T0a3cTlDO8LcDQ452tHb6aydhEpA8HezB0a8P4z-n0o-kS6nBH8lhLMC7Th9QHRRrVWHIAlHThwcOp9R3AGOa6L7b6-fUK9Ga-fnRCeCVD3pSf6tB42Oh9ZWs01RPEV0l6whZCUW7UP8Apgp0tEjpJUvCXzhR--X0seMzTui5dvNBpSTHi8KOPUadTcvcB9B3oz7PY2ZC1v046NR9qMJ2kzf7Hks8pyhsanrRmRxZg-PfzDK97b2Y-dwR-0";
const LVL2_DOG = "https://lh3.googleusercontent.com/aida-public/AB6AXuDqoI91QakjCYEghMIO_ZPamJnckGWhs7gsisX6K8cwDL8u2xQD-6jQ462tNxz9CbYu2PoibITTh8FTFCOcYwhPxVM9_hER0l5ZYvEnflbO3KGj2yeUI2Hj-sT60P3X58FcTd7n-TqzYjmFKfGLniOvyWWff0A8F9XPJrPoD-6snldPryPEcAbLwL4svOCpsCBuVrhtB_YeuIRMX1AoAh2Pbn-5bjU2qfuQAnC-mfaOcQuV9QqfFWW3flvW5dPjxOguz57Py03jIwgN";

export function Stats() {
  return (
    <div className="flex flex-col gap-8 pb-10">
      
      {/* Avatar Evolution */}
      <section className="bg-card rounded-xl border border-border p-5 shadow-[0_4px_12px_rgba(61,43,31,0.05)] flex flex-col gap-4 relative">
        <h2 className="text-xl font-semibold text-chocolate">Avatar Evolution</h2>
        
        <div className="flex items-end justify-between px-2 pt-4 pb-2 border-b-2 border-dashed border-border relative">
          
          <div className="flex flex-col items-center gap-2 opacity-50 grayscale z-10 w-12">
            <div className="w-12 h-12 flex items-end justify-center">
              <img src={LVL1_DOG} alt="Lvl 1 Dog" className="w-10 object-contain" />
            </div>
            <span className="text-[10px] font-semibold text-chocolate">Lvl 1</span>
          </div>

          <ArrowRight className="text-border absolute left-[22%] bottom-[20%] -translate-y-1/2" size={16} />

          <div className="flex flex-col items-center gap-2 z-10 relative">
            <div className="absolute -inset-2 bg-accent-red/10 rounded-full blur-md"></div>
            <div className="w-16 h-16 relative flex items-end justify-center drop-shadow-md">
              <img src={LVL2_DOG} alt="Lvl 2 Dog" className="w-14 object-contain transform scale-110" />
            </div>
            <span className="text-[10px] font-semibold bg-chocolate text-parchment px-2 py-0.5 rounded-full whitespace-nowrap">Lvl 2 (You)</span>
          </div>
          
          <ArrowRight className="text-border absolute left-[47%] bottom-[20%] -translate-y-1/2" size={16} />

          <div className="flex flex-col items-center gap-2 opacity-30 z-10 w-12">
            <div className="w-12 h-12 flex items-end justify-center pb-2">
              <span className="text-3xl">🐾</span>
            </div>
            <span className="text-[10px] font-semibold text-chocolate">Lvl 3</span>
          </div>

          <ArrowRight className="text-border absolute left-[72%] bottom-[20%] -translate-y-1/2" size={16} />

          <div className="flex flex-col items-center gap-2 opacity-30 z-10 w-12">
            <div className="w-12 h-12 flex items-end justify-center pb-2">
               <span className="text-3xl">🎖️</span>
            </div>
            <span className="text-[10px] font-semibold text-chocolate">Lvl 5</span>
          </div>

        </div>

        <p className="text-sm text-chocolate/70 text-center pt-2">
          Unlock Lvl 3 at 2000 XP to gain confidence and a sleek black collar.
        </p>
      </section>

      {/* 7-Day XP */}
      <section className="bg-card rounded-xl border border-border p-5 shadow-[0_4px_12px_rgba(61,43,31,0.05)] flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-chocolate">7-Day XP</h2>
          <span className="text-xs font-bold bg-border px-2 py-1 rounded text-chocolate">Avg: 32 XP</span>
        </div>
        
        <div className="h-40 flex items-end justify-between pt-4 pb-2 border-b border-border gap-2">
          {/* Mock data bars for Mon-Sun */}
          <Bar height="20%" label="Mon" val="15" />
          <Bar height="50%" label="Tue" val="35" />
          <Bar height="70%" label="Wed" val="45" />
          <Bar height="30%" label="Thu" val="20" />
          <Bar height="85%" label="Fri" val="55" highlight />
          <Bar height="15%" label="Sat" val="10" />
          <Bar height="60%" label="Sun" val="40" />
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 gap-4">
         <StatCard icon={<Star size={16}/>} value="1,250" label="Total XP Earned" />
         <StatCard icon={<span className="font-bold text-sm">⛃</span>} value="320" label="Units Spent" />
         <StatCard icon={<Flame size={16} className="text-accent-red" />} value="14" label="Perfect Days" />
         <StatCard icon={<TrendingUp size={16}/>} value="8" label="Best Streak" />
      </section>
      
    </div>
  );
}

function Bar({ height, label, val, highlight = false }: { height: string, label: string, val: string, highlight?: boolean }) {
  return (
    <div className="w-full flex flex-col items-center justify-end h-full gap-1 group">
      <span className="text-[10px] font-bold text-chocolate opacity-0 group-hover:opacity-100 transition-opacity">{val}</span>
      <div 
        className={`w-full rounded-t-[4px] transition-all duration-300 ${highlight ? 'bg-accent-red' : 'bg-chocolate group-hover:bg-accent-red'}`} 
        style={{ height }}
      />
      <span className={`text-[10px] font-semibold ${highlight ? 'text-accent-red font-bold' : 'text-chocolate/60'}`}>{label}</span>
    </div>
  );
}

function StatCard({ icon, value, label }: { icon: React.ReactNode, value: string, label: string }) {
  return (
    <div className="bg-card rounded-xl border border-border p-4 shadow-[0_4px_12px_rgba(61,43,31,0.05)] flex flex-col gap-2 items-start justify-center">
      <div className="w-8 h-8 rounded-full bg-border flex items-center justify-center text-chocolate">
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-[40px] leading-[48px] font-bold text-chocolate font-sans tracking-tight">{value}</span>
        <span className="text-xs font-semibold text-chocolate/60 tracking-wider uppercase mt-1">{label}</span>
      </div>
    </div>
  );
}
