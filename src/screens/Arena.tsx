import React from 'react';
import { AlertTriangle, Check } from 'lucide-react';

const BOSS_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuB6WG5V9-qJcKNvu3NVibsmnGSswCWnxq4WW409LU4LZ2S16IAaXJ02AskQZzjLzk6qCq0RFQlRXC41abZetxPUQhCPS9yGEobHpQVvS2784xa3srg5m58x8Bo3RnqCYbtSMxWpZtcwBygqqwweoPkQhBMQEiRMpk_4xmajnRGCx-yMYKlGilXMemWPN5lNshO_1wnX1tSEj1W1S51NfgPhxUr35GCbSVQqHw_NGlMK6AxtId_SROxqeTLf9omKB9nZazxx33DAJhAF";

export function Arena() {
  return (
    <div className="flex flex-col gap-8 pb-10">
      {/* XP Frozen Warning */}
      <div className="bg-accent-red-light border border-accent-red text-accent-red rounded-lg p-3 flex items-start gap-2 shadow-sm animate-pulse">
        <AlertTriangle className="mt-0.5 shrink-0" size={20} />
        <div>
          <p className="text-xs font-bold uppercase mb-1">XP Frozen!</p>
          <p className="text-sm">You missed a habit yesterday. Defeat the boss to unfreeze XP.</p>
        </div>
      </div>

      {/* Arena Boss Area */}
      <section className="flex flex-col gap-4">
        <div className="flex justify-between items-end mb-1">
          <h2 className="text-xl font-semibold text-chocolate">Current Boss</h2>
          <span className="text-xs font-bold bg-accent-red/10 text-accent-red px-2 py-1 rounded-full uppercase tracking-wider">Level 1</span>
        </div>
        
        <div className="bg-card rounded-xl border border-border p-5 relative overflow-hidden shadow-[0_4px_12px_rgba(61,43,31,0.1)] group">
          <div className="w-32 h-32 mx-auto mb-4 relative z-10">
            <img 
              src={BOSS_URL} 
              alt="El Distracto" 
              className="w-full h-full object-cover rounded-full border-4 border-parchment transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          
          <div className="text-center relative z-10 mb-4">
            <h3 className="text-2xl font-bold text-chocolate mb-1 tracking-tight">El Distracto</h3>
            <p className="text-sm text-chocolate/70">Drain his HP by completing habits.</p>
          </div>
          
          <div className="w-full relative z-10">
            <div className="flex justify-between text-xs font-semibold text-chocolate/60 mb-1">
              <span>HP</span>
              <span>6,500 / 10,000</span>
            </div>
            <div className="h-3 bg-border rounded-full overflow-hidden shadow-[inset_0_2px_4px_rgba(61,43,31,0.1)]">
              <div 
                className="h-full bg-accent-red rounded-full w-[65%] transition-all duration-1000 ease-out"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Today's Mission */}
      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-chocolate">Today's Mission</h2>
        <div className="flex flex-col gap-3">
          
          <HabitCard 
            id={1}
            title="1. Stretch"
            category="Health - Fitness"
            difficulty="Easy"
            xp="+5 XP"
          />
          <HabitCard 
            id={2}
            title="2. Exercise"
            category="Health - Fitness"
            difficulty="Medium"
            xp="+10 XP"
          />
          <HabitCard 
             id={3}
             title="3. Sleep"
             category="Health - Discipline"
             difficulty="Hard"
             xp="+15 XP"
          />

        </div>
        
        <button className="w-full mt-2 bg-chocolate text-parchment text-lg font-bold py-3 px-4 rounded-xl shadow-md hover:opacity-90 active:scale-95 transition-all">
          Sync Progress
        </button>
      </section>
    </div>
  );
}

function HabitCard({ id, title, category, difficulty, xp }: { id: number, title: string, category: string, difficulty: string, xp: string }) {
  const [checked, setChecked] = React.useState(false);
  
  return (
    <div 
      onClick={() => setChecked(!checked)}
      className="bg-card rounded-xl border border-border p-4 flex items-center justify-between shadow-sm hover:shadow-[0_4px_12px_rgba(61,43,31,0.1)] transition-shadow cursor-pointer"
    >
      <div className="flex items-center gap-4">
        <button className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
          checked ? 'bg-accent-red border-accent-red text-white' : 'border-border text-transparent hover:border-accent-red'
        }`}>
          <Check size={16} strokeWidth={3} />
        </button>
        <div>
          <h4 className="font-semibold text-chocolate">{title}</h4>
          <p className="text-xs font-semibold text-chocolate/60 tracking-wider">{category}</p>
        </div>
      </div>
      <div className="flex flex-col items-end">
        <span className="text-xs font-bold bg-accent-red/10 text-accent-red px-2 py-0.5 rounded-full mb-1">{difficulty}</span>
        <span className="text-xs font-bold text-chocolate">{xp}</span>
      </div>
    </div>
  );
}
