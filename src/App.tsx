import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ChatPanel from './components/ChatPanel';
import { ADVISORS } from './services/gemini';
import { Scale, Zap } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [activeAdvisor, setActiveAdvisor] = useState<'LEGAL' | 'CRYPTO' | null>(null);

  const handleOpenAdvisor = (type: 'LEGAL' | 'CRYPTO') => {
    setActiveAdvisor(type);
  };

  return (
    <div className="flex h-screen w-screen bg-[#0a0a0a] overflow-hidden">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenAdvisor={handleOpenAdvisor}
      />
      
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'assets' && (
          <div className="flex-1 flex items-center justify-center text-zinc-500">
            <p>Asset Management Module - Coming Soon</p>
          </div>
        )}
        {activeTab === 'compliance' && (
          <div className="flex-1 flex items-center justify-center text-zinc-500">
            <p>Compliance & KYC Module - Coming Soon</p>
          </div>
        )}

        <AnimatePresence>
          {activeAdvisor && (
            <ChatPanel 
              advisor={{
                ...ADVISORS[activeAdvisor],
                icon: activeAdvisor === 'LEGAL' ? Scale : Zap
              }} 
              onClose={() => setActiveAdvisor(null)} 
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
