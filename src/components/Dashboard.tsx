import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import { 
  Plus, Search, Filter, MoreHorizontal, 
  TrendingUp, Shield, Globe, Activity 
} from 'lucide-react';
import { RWAAsset } from '../types';
import TokenizeModal from './TokenizeModal';
import { cn } from '../lib/utils';

const MOCK_ASSETS: RWAAsset[] = [
  {
    id: '1',
    name: 'Skyline Plaza - Manhattan',
    type: 'Real Estate',
    valuation: 45000000,
    tokenSupply: 1000000,
    tokenPrice: 45,
    status: 'Trading',
    liquidityScore: 88,
    riskProfile: 'Low',
    createdAt: '2025-10-12'
  },
  {
    id: '2',
    name: 'Vintage Bordeaux Collection',
    type: 'Commodities',
    valuation: 2500000,
    tokenSupply: 25000,
    tokenPrice: 100,
    status: 'Tokenized',
    liquidityScore: 65,
    riskProfile: 'Moderate',
    createdAt: '2025-11-05'
  },
  {
    id: '3',
    name: 'Tech Ventures Fund IV',
    type: 'Private Equity',
    valuation: 120000000,
    tokenSupply: 1200000,
    tokenPrice: 100,
    status: 'Legal Review',
    liquidityScore: 42,
    riskProfile: 'High',
    createdAt: '2026-01-20'
  }
];

const CHART_DATA = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
  { name: 'Jun', value: 5500 },
];

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex-1 p-8 space-y-8 overflow-y-auto bg-[#0a0a0a]">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-light text-white tracking-tight">Portfolio Overview</h1>
          <p className="text-zinc-500 text-sm mt-1">Manage and monitor your tokenized real-world assets.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-lg shadow-emerald-500/10"
        >
          <Plus size={18} />
          Tokenize Asset
        </button>
      </div>

      <TokenizeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total TVL', value: '$167.5M', change: '+12.4%', icon: Globe, color: 'text-blue-500' },
          { label: 'Active Tokens', value: '2.2M', change: '+5.2%', icon: Activity, color: 'text-emerald-500' },
          { label: 'Avg Liquidity', value: '72/100', change: '+2.1%', icon: TrendingUp, color: 'text-orange-500' },
          { label: 'Security Score', value: '99.9%', change: 'Stable', icon: Shield, color: 'text-purple-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-[#141414] border border-[#2a2a2a] p-5 rounded-2xl">
            <div className="flex justify-between items-start mb-4">
              <div className={stat.color}>
                <stat.icon size={20} />
              </div>
              <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">
                {stat.change}
              </span>
            </div>
            <p className="text-zinc-500 text-xs uppercase tracking-widest mb-1">{stat.label}</p>
            <h3 className="text-2xl font-medium text-white">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#141414] border border-[#2a2a2a] p-6 rounded-2xl">
          <h3 className="text-sm font-medium text-white mb-6">Market Activity</h3>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CHART_DATA}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" vertical={false} />
                <XAxis dataKey="name" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '8px' }}
                  itemStyle={{ color: '#10b981' }}
                />
                <Area type="monotone" dataKey="value" stroke="#10b981" fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-[#141414] border border-[#2a2a2a] p-6 rounded-2xl">
          <h3 className="text-sm font-medium text-white mb-6">Asset Distribution</h3>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" vertical={false} />
                <XAxis dataKey="name" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '8px' }}
                  itemStyle={{ color: '#3b82f6' }}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Assets Table */}
      <div className="bg-[#141414] border border-[#2a2a2a] rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-[#2a2a2a] flex justify-between items-center">
          <h3 className="text-sm font-medium text-white">Asset Inventory</h3>
          <div className="flex gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={14} />
              <input 
                type="text" 
                placeholder="Search assets..." 
                className="bg-[#0a0a0a] border border-[#2a2a2a] rounded-lg pl-9 pr-4 py-1.5 text-xs text-zinc-300 focus:outline-none focus:border-emerald-500/50"
              />
            </div>
            <button className="p-2 border border-[#2a2a2a] rounded-lg text-zinc-400 hover:bg-white/5">
              <Filter size={14} />
            </button>
          </div>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="text-[10px] uppercase tracking-widest text-zinc-500 border-b border-[#2a2a2a]">
              <th className="px-6 py-4 font-medium">Asset Name</th>
              <th className="px-6 py-4 font-medium">Type</th>
              <th className="px-6 py-4 font-medium">Valuation</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Liquidity</th>
              <th className="px-6 py-4 font-medium">Risk</th>
              <th className="px-6 py-4 font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2a2a2a]">
            {MOCK_ASSETS.map((asset) => (
              <tr key={asset.id} className="group hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-white">{asset.name}</div>
                  <div className="text-[10px] text-zinc-500 font-mono">ID: {asset.id}</div>
                </td>
                <td className="px-6 py-4 text-xs text-zinc-400">{asset.type}</td>
                <td className="px-6 py-4 text-xs text-zinc-300 font-mono">
                  ${(asset.valuation / 1000000).toFixed(1)}M
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "text-[10px] px-2 py-1 rounded-full font-medium",
                    asset.status === 'Trading' ? "bg-emerald-500/10 text-emerald-500" :
                    asset.status === 'Tokenized' ? "bg-blue-500/10 text-blue-500" :
                    "bg-orange-500/10 text-orange-500"
                  )}>
                    {asset.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="w-24 bg-[#2a2a2a] h-1 rounded-full overflow-hidden">
                    <div 
                      className="bg-emerald-500 h-full" 
                      style={{ width: `${asset.liquidityScore}%` }}
                    />
                  </div>
                  <div className="text-[10px] text-zinc-500 mt-1">{asset.liquidityScore}/100</div>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "text-[10px] font-medium",
                    asset.riskProfile === 'Low' ? "text-emerald-500" :
                    asset.riskProfile === 'Moderate' ? "text-orange-500" :
                    "text-red-500"
                  )}>
                    {asset.riskProfile}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-zinc-500 hover:text-white transition-colors">
                    <MoreHorizontal size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
