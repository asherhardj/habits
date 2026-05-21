import { Home, BarChart2, ShoppingBag, Settings } from 'lucide-react';
import { Tab } from '../types';

interface BottomNavProps {
  currentTab: Tab;
  setCurrentTab: (tab: Tab) => void;
}

export function BottomNav({ currentTab, setCurrentTab }: BottomNavProps) {
  const navItems = [
    { id: 'arena', label: 'Arena', icon: Home },
    { id: 'stats', label: 'Stats', icon: BarChart2 },
    { id: 'shop', label: 'Shop', icon: ShoppingBag },
    { id: 'settings', label: 'Settings', icon: Settings },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-50 flex justify-around items-center h-[72px] px-4 pb-safe bg-parchment rounded-t-xl shadow-[0_-4px_12px_rgba(61,43,31,0.05)] border-t border-border">
      {navItems.map(({ id, label, icon: Icon }) => {
        const isActive = currentTab === id;
        return (
          <button
            key={id}
            onClick={() => setCurrentTab(id)}
            className={`flex flex-col items-center justify-center p-2 rounded-lg transition-colors active:scale-90 duration-200 w-16 h-16 group ${
              isActive ? 'text-chocolate-light font-bold' : 'text-chocolate opacity-60 hover:bg-[#fff3d9]'
            }`}
          >
            <div className="relative">
              <Icon 
                className={`mb-1 ${isActive ? 'fill-current' : ''}`} 
                size={24} 
                strokeWidth={isActive ? 2.5 : 2} 
              />
              {isActive && (
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-chocolate-light rounded-full"></span>
              )}
            </div>
            <span className="text-[10px] font-semibold">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
