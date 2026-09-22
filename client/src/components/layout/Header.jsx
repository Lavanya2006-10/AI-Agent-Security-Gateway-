import React from 'react';
import { useGateway } from '../../context/GatewayContext';
import { ShieldCheck, HeartPulse, RefreshCw, Zap, Power, Layers, Presentation, Terminal } from 'lucide-react';

export const Header = () => {
  const {
    stats,
    refreshData,
    loading,
    setKillSwitchModal,
    setArchitectureModalOpen,
    setPitchDeckModalOpen,
    setTerminalModalOpen,
    setActiveTab,
    agents,
  } = useGateway();

  return (
    <header className="h-16 bg-[#080E1C]/90 backdrop-blur-md border-b border-slate-800/80 px-6 flex items-center justify-between flex-shrink-0 z-10">
      {/* Title & Subtitle */}
      <div>
        <div className="flex items-center space-x-2">
          <h1 className="text-base font-bold text-white tracking-tight flex items-center space-x-2">
            <span>AI Agent Security Gateway</span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-blue-950/80 text-blue-400 border border-blue-800/60 font-medium">
              v2.4 Enterprise
            </span>
          </h1>
        </div>
        <p className="text-xs text-slate-400 font-medium">
          Real-time protection for AI-powered enterprise systems
        </p>
      </div>

      {/* Statuses & Action Badges */}
      <div className="flex items-center space-x-4">
        {/* Gateway Status Badge */}
        <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-700/50 shadow-sm shadow-emerald-950/50">
          <ShieldCheck className="w-4 h-4 text-emerald-400 animate-pulse" />
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-wider text-emerald-400 font-bold leading-none">Gateway Status</span>
            <span className="text-xs font-extrabold text-emerald-300 font-mono leading-tight">● PROTECTED</span>
          </div>
        </div>

        {/* System Health */}
        <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-cyan-950/40 border border-cyan-800/50 shadow-sm shadow-cyan-950/50">
          <HeartPulse className="w-4 h-4 text-cyan-400" />
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-wider text-cyan-400 font-bold leading-none">System Health</span>
            <span className="text-xs font-extrabold text-cyan-300 font-mono leading-tight">
              {stats?.systemHealth || 98}%
            </span>
          </div>
        </div>

        {/* Pitch Deck / Presentation Trigger */}
        <button
          onClick={() => setPitchDeckModalOpen(true)}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-amber-950/40 border border-amber-800/50 text-amber-300 hover:bg-amber-900/60 hover:text-white transition-all text-xs font-semibold shadow-sm"
          title="Open Pitch Deck / Presentation Slides"
        >
          <Presentation className="w-3.5 h-3.5 text-amber-400" />
          <span>Pitch Deck</span>
        </button>

        {/* CLI Agent Terminal Trigger */}
        <button
          onClick={() => setTerminalModalOpen(true)}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-800/50 text-emerald-300 hover:bg-emerald-900/60 hover:text-white transition-all text-xs font-semibold shadow-sm"
          title="Open In-Browser CLI Python/Node Agent Runner"
        >
          <Terminal className="w-3.5 h-3.5 text-emerald-400" />
          <span>Agent CLI</span>
        </button>

        {/* Architecture Diagram Trigger */}
        <button
          onClick={() => setArchitectureModalOpen(true)}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-purple-950/40 border border-purple-800/50 text-purple-300 hover:bg-purple-900/60 hover:text-white transition-all text-xs font-semibold"
          title="Inspect the 11 Microservices Architecture"
        >
          <Layers className="w-3.5 h-3.5 text-purple-400" />
          <span>Architecture</span>
        </button>

        {/* Agent Simulator Fast Link */}
        <button
          onClick={() => setActiveTab('agent-simulator')}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white transition-all text-xs font-bold shadow-md shadow-cyan-900/40"
        >
          <Zap className="w-3.5 h-3.5" />
          <span>Interactive Demo</span>
        </button>

        {/* Emergency Stop Button */}
        <button
          onClick={() => setKillSwitchModal({ open: true, agent: agents[0] || null })}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-rose-700 to-red-600 hover:from-rose-600 hover:to-red-500 text-white transition-all text-xs font-bold shadow-md shadow-red-950/50"
        >
          <Power className="w-3.5 h-3.5" />
          <span>EMERGENCY STOP</span>
        </button>

        {/* Refresh Button */}
        <button
          onClick={refreshData}
          disabled={loading}
          title="Refresh Telemetry"
          className="p-2 rounded-lg bg-slate-800/60 hover:bg-slate-700/60 text-slate-400 hover:text-white transition-colors border border-slate-700/60"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-cyan-400' : ''}`} />
        </button>
      </div>
    </header>
  );
};
