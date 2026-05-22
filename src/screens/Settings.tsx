import React, { useState } from 'react';
import { MoonStar, Volume2, Camera, Image as ImageIcon, Bot, Info, Trash2, ChevronRight } from 'lucide-react';

export function Settings({ isDarkMode, setIsDarkMode }: any) {
  return (
    <div className="flex flex-col gap-8 pb-10">
      
      <section className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold text-chocolate">Settings</h2>
        <p className="text-sm text-chocolate/70">Manage your preferences and beta features.</p>
      </section>

      {/* Preferences */}
      <section className="flex flex-col gap-4">
        <h3 className="text-xl font-semibold text-chocolate-light border-b border-border pb-2">Preferences</h3>
        
        <div className="bg-card border border-border rounded-xl p-5 flex flex-col gap-4 shadow-[0_4px_12px_rgba(61,43,31,0.05)]">
          <SettingToggle icon={<MoonStar className="text-chocolate-light" />} label="Dark / Light theme" checked={isDarkMode} onChange={setIsDarkMode} />
          <div className="w-full h-px bg-border/50"></div>
          <SettingToggle icon={<Volume2 className="text-chocolate-light" />} label="Sound Effects" initialChecked />
        </div>
      </section>

      {/* AI Verification Beta */}
      <section className="flex flex-col gap-4 mt-2">
        <div className="flex items-center justify-between border-b border-border pb-2">
          <h3 className="text-xl font-semibold text-chocolate-light">AI Verification Beta</h3>
          <span className="bg-chocolate/10 text-chocolate px-2 py-1 rounded text-xs font-bold uppercase tracking-wide">Experimental</span>
        </div>

        <div className="flex flex-col gap-4">
          <BetaToggle 
            icon={<Camera className="text-chocolate-light" size={28} />}
            title="Posture and Fitness"
            desc="Camera vision for form analysis."
            initialChecked
          />
          <BetaToggle 
            icon={<ImageIcon className="text-chocolate-light" size={28} />}
            title="Healthy Diet"
            desc="Photo recognition for meals."
            initialChecked
          />
          <div className="opacity-75">
            <BetaToggle 
              icon={<Bot className="text-chocolate-light" size={28} />}
              title="Recovery and Growth"
              desc="Chatbot for fitness suggestions."
            />
          </div>
        </div>
      </section>

      {/* Danger Zone */}
      <section className="flex flex-col gap-4 pt-4">
        <div className="bg-surface-container border border-accent-red-light rounded-xl p-5 flex flex-col gap-4">
          
          <button className="w-full flex justify-between items-center py-2 hover:opacity-80 transition-opacity">
            <div className="flex items-center gap-3">
              <Info className="text-chocolate" size={24} />
              <span className="font-semibold text-chocolate text-base">App Info</span>
            </div>
            <ChevronRight className="text-chocolate/60" size={20} />
          </button>
          
          <div className="w-full h-px bg-border/50"></div>
          
          <div className="flex flex-col gap-3 pt-2">
            <div className="flex items-center gap-3">
              <Trash2 className="text-accent-red" size={24} />
              <span className="font-semibold text-accent-red text-base">Danger Zone</span>
            </div>
            <p className="text-sm text-chocolate/70">Permanently delete all habits, XP, and units.</p>
            <button className="mt-2 w-full bg-accent-red-light text-accent-red text-sm py-3 rounded-xl border border-accent-red/20 hover:bg-accent-red hover:text-white transition-colors font-bold uppercase tracking-wide">
              Reset Data
            </button>
          </div>

        </div>
      </section>
      
    </div>
  );
}

function SettingToggle({ icon, label, initialChecked = false, checked, onChange }: any) {
  const [internalChecked, setInternalChecked] = useState(initialChecked);
  const isControlled = checked !== undefined && onChange !== undefined;
  
  const resolvedChecked = isControlled ? checked : internalChecked;
  const resolvedOnChange = isControlled ? onChange : setInternalChecked;

  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-3">
        {icon}
        <span className="font-semibold text-chocolate text-base">{label}</span>
      </div>
      <Switch checked={resolvedChecked} onChange={resolvedOnChange} />
    </div>
  );
}

function BetaToggle({ icon, title, desc, initialChecked = false }: any) {
  const [checked, setChecked] = useState(initialChecked);
  return (
    <div className="bg-card border border-border rounded-xl p-4 flex gap-4 items-start shadow-sm">
      <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="flex flex-col gap-1 flex-grow">
        <h4 className="font-semibold text-chocolate font-sans">{title}</h4>
        <p className="text-sm text-chocolate/70 leading-snug">{desc}</p>
      </div>
      <div className="pt-2">
         <Switch checked={checked} onChange={setChecked} />
      </div>
    </div>
  );
}

function Switch({ checked, onChange }: { checked: boolean, onChange: (c: boolean) => void }) {
  return (
    <div 
      className="relative flex items-center cursor-pointer ml-2" 
      onClick={() => onChange(!checked)}
    >
      <div 
        className={`w-12 h-6 rounded-full transition-colors border border-border ${checked ? 'bg-chocolate border-chocolate' : 'bg-surface-dim'}`}
      >
        <div 
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform shadow-sm ${checked ? 'translate-x-6' : 'translate-x-0'}`}
        />
      </div>
    </div>
  );
}
