import React from 'react';
import { Shield, Zap, Lock } from 'lucide-react';

const LVL3_DOG = "https://lh3.googleusercontent.com/aida-public/AB6AXuCP3g8OCkHr2YocyZxvpggVgBi5-3a0NQlPCqeU7AU5WNwjP7j-dXmqFl5AWE4wnOJeMCjwmCos_c4AqHp12QlhbKnnji60qY2OpoqRYQ011uAkrKR3pjc0rbLUyOMCHRrZiMe8WJ2-Nx9Euuv2CRYpl-2QNrpPRgD4WW8NjW-vnmH7A7TmMJ3iPQDsU3wE0WLN9rFaq9U2WapZZdbr7E0ANX7pTIyCHZsJYSFfFFlxeymlRMig3QvDxqRPFvk4FRBqUZcD1QcDsy6z";
const HEADPHONES = "https://lh3.googleusercontent.com/aida-public/AB6AXuBnRu7EAVBXeINYKys_4-LTL3Yh95JTa3nq2LNCNlaE7YC07TkjhFg0nXCROvx2v7jPJ3-EwhcpFl7Qb67xuGI8Wq_45HKNw0vA7naIMLExnDjJXIJXUvTJAiPQQODJBepvjpsRNmKLgH7duvkHNowEJI-AXQbzVrEgBdRxX6O3_3mtCLumLiDlbdxDX29lFcNN92ezGiARyWLtorrqcNWFVtx9he1ceDloLTVII8lZ3Os8pMBGobl6DdZ17JyJwzl8Upqqhkc3qpGY";
const GLASSES = "https://lh3.googleusercontent.com/aida-public/AB6AXuCFVAC6-mDY9NWMc-M_BtQYlzc9nOeph97jU9tBrC7xrtxs6XeH-6LEAZMBZoTfT6sj04_dk1cWCEupYUqFAimfgZ90WEkTiQcFyehFiT-gzJcz32V1nffr38rUddkEQMQyKbryI_IM20mgvAq4SrDIS9S2u-aykmS3fUn2NU10LeCnUAcS6_Iok5FjENQr8H8uOIZWAQIinWQzWr7-P0bSFTrWF9tJVXvEp3xFo1QVNuAawRTL48dom3LiaO620jscKPczRtb7Idwr";

export function Shop() {
  return (
    <div className="flex flex-col gap-8 pb-10">
      
      <section className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold text-chocolate">The Shop</h2>
        <p className="text-sm text-chocolate/70">Spend your hard-earned Units to boost your progress or style your companion.</p>
      </section>

      {/* Current Preview */}
      <section className="bg-card border border-border rounded-xl p-5 flex items-center justify-between shadow-[0_4px_12px_rgba(61,43,31,0.1)] relative overflow-hidden">
        <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-accent-yellow opacity-10 rounded-full blur-2xl"></div>
        <div className="flex flex-col gap-1 z-10">
          <span className="text-[10px] font-semibold text-chocolate/60 uppercase tracking-wider">Current Style</span>
          <h3 className="text-xl font-bold text-chocolate">Level 3 Companion</h3>
          <div className="mt-1 flex">
            <span className="bg-chocolate text-parchment px-2 py-0.5 rounded-full text-[10px] font-semibold">None</span>
          </div>
        </div>
        <div className="w-24 h-24 z-10 shrink-0">
          <img src={LVL3_DOG} alt="Lvl 3 Preview" className="w-full h-full object-contain drop-shadow-md mix-blend-multiply" />
        </div>
      </section>

      {/* Consumables */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-chocolate">Consumables</h3>
          <span className="text-xs font-semibold text-chocolate/60">Single Use</span>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          
          <div className="bg-card border border-border rounded-xl p-4 flex flex-col items-center text-center gap-3 hover:scale-95 transition-transform duration-200 cursor-pointer">
            <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center shadow-[inset_0_2px_4px_rgba(61,43,31,0.05)]">
              <Shield className="text-chocolate-light" size={24} />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-chocolate">Streak Shield</span>
              <span className="text-[10px] text-chocolate/70 leading-tight mt-1">Protects streak if 1 day missed</span>
            </div>
            <button className="w-full mt-auto bg-chocolate text-parchment text-sm font-semibold py-2 rounded-lg flex items-center justify-center gap-1 hover:opacity-90">
              <span className="font-bold text-sm">⛃</span>
              75
            </button>
          </div>

          <div className="bg-card border border-border rounded-xl p-4 flex flex-col items-center text-center gap-3 hover:scale-95 transition-transform duration-200 cursor-pointer">
             <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center shadow-[inset_0_2px_4px_rgba(61,43,31,0.05)]">
              <Zap className="text-accent-red" size={24} />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-chocolate">1.5x XP Boost</span>
              <span className="text-[10px] text-chocolate/70 leading-tight mt-1">Next 24h</span>
            </div>
            <button className="w-full mt-auto bg-chocolate text-parchment text-sm font-semibold py-2 rounded-lg flex items-center justify-center gap-1 hover:opacity-90">
              <span className="font-bold text-sm">⛃</span>
              100
            </button>
          </div>

        </div>
      </section>

      {/* Avatar Cosmetics */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-chocolate">Avatar Cosmetics</h3>
          <span className="text-xs font-semibold text-chocolate/60">Permanent</span>
        </div>
        
        <div className="flex flex-col gap-3">
          
          <CosmeticItem 
             icon={<span className="text-3xl text-chocolate">🐾</span>}
             title="Dog Collar"
             desc="Classic red leather"
             status="Purchased"
          />

          <CosmeticItem 
             imgUrl={HEADPHONES}
             title="Headphones"
             desc="Block out the noise"
             price={50}
          />

          <CosmeticItem 
             imgUrl={GLASSES}
             title="Circular Glasses"
             desc="Look smarter"
             price={50}
          />

          <CosmeticItem 
             icon={<span className="text-3xl text-chocolate">👔</span>}
             title="Tuxedo"
             desc="Formal attire"
             price={50}
          />

          <CosmeticItem 
             icon={<span className="text-3xl text-chocolate">🧣</span>}
             title="Brown Scarf"
             desc="Requires Level 4"
             price={100}
             locked
          />

          <CosmeticItem 
             icon={<span className="text-3xl text-accent-yellow">👑</span>}
             title="Crown"
             desc="Requires Level 5"
             price={500}
             locked
          />

        </div>
      </section>
      
    </div>
  );
}

function CosmeticItem({ icon, imgUrl, title, desc, price, status, locked }: any) {
  return (
    <div className={`bg-card border border-border rounded-xl p-3 flex items-center gap-4 relative shadow-[0_4px_12px_rgba(61,43,31,0.05)] ${locked ? 'opacity-50 grayscale pointer-events-none' : ''}`}>
      
      {locked && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-parchment/40 backdrop-blur-[1px] rounded-xl">
          <div className="bg-card rounded-full p-2 border border-border">
            <Lock className="text-chocolate" size={20} />
          </div>
        </div>
      )}

      <div className="w-16 h-16 rounded-xl bg-surface-container-high flex items-center justify-center shrink-0 shadow-[inset_0_2px_4px_rgba(61,43,31,0.05)] p-2">
        {imgUrl ? (
          <img src={imgUrl} alt={title} className="w-full h-full object-contain mix-blend-multiply" />
        ) : (
          icon
        )}
      </div>

      <div className="flex flex-col flex-grow">
        <span className="font-bold text-chocolate text-sm md:text-base">{title}</span>
        <span className="text-[11px] text-chocolate/70">{desc}</span>
      </div>

      {status === 'Purchased' ? (
        <div className="px-3 py-1 bg-surface-container-high rounded-lg border border-border">
          <span className="text-xs font-semibold text-chocolate/70">Purchased</span>
        </div>
      ) : (
        <button className="bg-chocolate text-parchment shrink-0 text-sm font-semibold px-4 py-2 rounded-lg flex items-center justify-center gap-1 hover:opacity-90 active:scale-95 transition-transform z-10 relative">
          <span className="font-bold text-sm">⛃</span>
          {price}
        </button>
      )}

    </div>
  );
}
