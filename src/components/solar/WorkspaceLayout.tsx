import React from 'react';
import {
  LayoutGrid,
  MousePointer2,
  Box as BoxIcon,
  Trash2,
  RotateCw,
  Zap,
  Sun,
  BarChart3,
  FileText,
  Settings,
  Plus
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface WorkspaceLayoutProps {
  children: React.ReactNode;
  activeTool: string;
  setActiveTool: (tool: string) => void;
  onAutoLayout: () => void;
  metrics: {
    panels: number;
    capacity: number;
    annualYield: number;
    roi: number;
  };
}

export default function WorkspaceLayout({
  children,
  activeTool,
  setActiveTool,
  onAutoLayout,
  metrics
}: WorkspaceLayoutProps) {
  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      {/* Sidebar Tools */}
      <aside className="w-20 border-r border-white/10 flex flex-col items-center py-6 gap-6 bg-zinc-950/50 backdrop-blur-xl">
        <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-blue-500/20">
          <Zap className="w-6 h-6 text-white" />
        </div>

        <ToolButton
          icon={<MousePointer2 className="w-5 h-5" />}
          active={activeTool === 'select'}
          onClick={() => setActiveTool('select')}
          label="Select"
        />
        <ToolButton
          icon={<BoxIcon className="w-5 h-5" />}
          active={activeTool === 'panel'}
          onClick={() => setActiveTool('panel')}
          label="Add Panel"
        />
        <ToolButton
          icon={<Plus className="w-5 h-5" />}
          active={activeTool === 'obstacle'}
          onClick={() => setActiveTool('obstacle')}
          label="Obstacle"
        />

        <div className="mt-auto flex flex-col gap-4">
          <ToolButton icon={<Settings className="w-5 h-5" />} onClick={() => {}} label="Settings" />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative">
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-zinc-950/30 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-semibold tracking-tight">Project: <span className="text-blue-400">Green Residence</span></h1>
            <div className="h-4 w-px bg-white/10 mx-2" />
            <div className="flex items-center gap-2 text-sm text-gray-400">
               <Sun className="w-4 h-4" />
               <span>Clear Sky, 24°C</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <button
                onClick={onAutoLayout}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/25"
             >
                <Zap className="w-4 h-4 fill-current" />
                AI Auto Layout
             </button>
             <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-lg text-sm font-medium border border-white/10 transition-colors">
                <FileText className="w-4 h-4" />
                Export Proposal
             </button>
          </div>
        </header>

        <div className="flex-1 relative">
           {children}
        </div>

        {/* Bottom Metrics Bar */}
        <footer className="h-24 border-t border-white/10 bg-zinc-950/80 backdrop-blur-2xl flex items-center px-8 gap-12">
            <MetricItem label="System Size" value={`${metrics.capacity.toFixed(1)} kWp`} sub="DC Capacity" />
            <MetricItem label="Annual Yield" value={`${metrics.annualYield.toLocaleString()} kWh`} sub="Estimated Gen" />
            <MetricItem label="ROI Period" value={`${metrics.roi} Years`} sub="Break-even" />
            <MetricItem label="Panels" value={metrics.panels.toString()} sub="Total Modules" />

            <div className="ml-auto flex items-center gap-4">
               <div className="text-right">
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Total Savings</p>
                  <p className="text-xl font-bold text-green-400">$12,450</p>
               </div>
               <div className="w-12 h-12 rounded-full border-2 border-green-500/30 flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-green-500" />
               </div>
            </div>
        </footer>
      </main>

      {/* Right Sidebar - Analytics Overlay */}
      <aside className="w-80 border-l border-white/10 bg-zinc-950/50 backdrop-blur-xl p-6 flex flex-col gap-6">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-500">Analytics Overlay</h2>

          <div className="space-y-4">
             <div className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-blue-500/50 transition-colors cursor-pointer group">
                <div className="flex justify-between items-center mb-2">
                   <p className="text-sm font-medium">Shadow Heatmap</p>
                   <div className="w-8 h-4 bg-blue-600 rounded-full relative">
                      <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full" />
                   </div>
                </div>
                <p className="text-xs text-gray-500">Visualize shading losses throughout the year.</p>
             </div>

             <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <p className="text-sm font-medium mb-3">Irradiance Distribution</p>
                <div className="h-32 flex items-end gap-1 px-1">
                   {[40, 60, 85, 95, 80, 65, 45, 30].map((h, i) => (
                      <div key={i} className="flex-1 bg-blue-500/40 rounded-t-sm hover:bg-blue-500 transition-all cursor-help" style={{ height: `${h}%` }} />
                   ))}
                </div>
                <div className="flex justify-between mt-2 text-[10px] text-gray-500 uppercase tracking-tighter">
                   <span>Jan</span><span>Jun</span><span>Dec</span>
                </div>
             </div>

             <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-xl p-4 border border-blue-500/20">
                <div className="flex items-center gap-2 mb-2">
                   <div className="p-1.5 bg-blue-500 rounded-lg"><Zap className="w-4 h-4 text-white" /></div>
                   <p className="text-sm font-bold">Optimization Score</p>
                </div>
                <p className="text-3xl font-black italic tracking-tighter">94/100</p>
                <p className="text-xs text-blue-300 mt-1">Your layout is 12% more efficient than average.</p>
             </div>
          </div>
      </aside>
    </div>
  );
}

function ToolButton({ icon, active, onClick, label }: { icon: React.ReactNode, active?: boolean, onClick: () => void, label: string }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-12 h-12 flex items-center justify-center rounded-xl transition-all relative group",
        active ? "bg-blue-600 text-white shadow-lg shadow-blue-500/40" : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
      )}
      title={label}
    >
      {icon}
      <span className="absolute left-16 px-2 py-1 bg-zinc-800 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
        {label}
      </span>
    </button>
  );
}

function MetricItem({ label, value, sub }: { label: string, value: string, sub: string }) {
  return (
    <div className="flex flex-col">
       <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold">{label}</p>
       <p className="text-xl font-bold tracking-tight">{value}</p>
       <p className="text-[10px] text-gray-400">{sub}</p>
    </div>
  );
}
