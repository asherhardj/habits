/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Tab } from './types';
import { TopBar } from './components/TopBar';
import { BottomNav } from './components/BottomNav';
import { Arena } from './screens/Arena';
import { Stats } from './screens/Stats';
import { Shop } from './screens/Shop';
import { Settings } from './screens/Settings';

export default function App() {
  const [currentTab, setCurrentTab] = useState<Tab>('arena');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className="w-full min-h-screen text-slate-900 selection:bg-chocolate selection:text-white bg-parchment">
      <TopBar currentTab={currentTab} />
      
      <main className="w-full max-w-[480px] mx-auto min-h-screen flex flex-col pt-24 px-6 pb-24">
        {currentTab === 'arena' && <Arena />}
        {currentTab === 'stats' && <Stats />}
        {currentTab === 'shop' && <Shop />}
        {currentTab === 'settings' && <Settings isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />}
      </main>
      
      <BottomNav currentTab={currentTab} setCurrentTab={setCurrentTab} />
    </div>
  );
}
