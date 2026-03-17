import React from 'react';
import { 
  LayoutDashboard, 
  Scale, 
  Zap, 
  ShieldCheck, 
  Settings, 
  LogOut,
  Layers
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAdvisor: (type: 'LEGAL' | 'CRYPTO') => void;
}

export default function Sidebar({ activeTab, setActiveTab, onOpenAdvisor }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'assets', label: 'Assets', icon: Layers },
    { id: 'compliance', label: 'Compliance', icon: ShieldCheck },
  ];

  return (
    <div className="w-64 bg-[#141414] border-r border-[#2a2a2a] flex flex-col h-full">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold">
          A
        </div>
        <span className="text-white font-medium tracking-tight">AssetFlow RWA</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        <p className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold mb-4 px-2">Main Menu</p>
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all",
              activeTab === item.id 
                ? "bg-emerald-500/10 text-emerald-500" 
                : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
            )}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}

        <div className="pt-8 space-y-1">
          <p className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold mb-4 px-2">AI Advisors</p>
          <button
            onClick={() => onOpenAdvisor('LEGAL')}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-zinc-500 hover:text-zinc-300 hover:bg-white/5 transition-all"
          >
            <Scale size={18} className="text-blue-500" />
            Legal Counsel
          </button>
          <button
            onClick={() => onOpenAdvisor('CRYPTO')}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-zinc-500 hover:text-zinc-300 hover:bg-white/5 transition-all"
          >
            <Zap size={18} className="text-orange-500" />
            Crypto Strategist
          </button>
        </div>
      </nav>

      <div className="p-4 border-t border-[#2a2a2a] space-y-1">
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-zinc-500 hover:text-zinc-300 hover:bg-white/5 transition-all">
          <Settings size={18} />
          Settings
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-zinc-500 hover:text-red-400 hover:bg-red-400/5 transition-all">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
}
