import React from 'react';
import { useGateway } from '../../context/GatewayContext';
import {
  LayoutDashboard,
  Bot,
  Activity,
  ShieldAlert,
  UserCheck,
  FileText,
  Bell,
  Zap,
  PlayCircle,
  Sliders,
  Settings,
  Shield,
  Layers,
  Power,
  Presentation,
  Terminal,
} from 'lucide-react';

export const Sidebar = () => {
  const {
    activeTab,
    setActiveTab,
    pendingApprovalsCount,
    alerts,
    setArchitectureModalOpen,
    setPitchDeckModalOpen,
    setTerminalModalOpen,
    setKillSwitchModal,
    agents,
  } = useGateway();

  const criticalAlertsCount = alerts.filter(a => a.severity === 'CRITICAL' && !a.acknowledged).length;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, color: 'text-cyan-400' },
    { id: 'agent-simulator', label: 'Agent Simulator', icon: PlayCircle, color: 'text-emerald-400', badge: 'DEMO' },
    { id: 'attack-simulator', label: 'Attack Simulator', icon: Zap, color: 'text-rose-400', badge: 'LIVE' },
    { id: 'agents', label: 'AI Agents', icon: Bot, color: 'text-blue-400' },
    { id: 'requests', label: 'Requests', icon: Activity, color: 'text-cyan-400' },
    { id: 'risk-center', label: 'Risk Center', icon: ShieldAlert, color: 'text-amber-400' },
    {
      id: 'approvals',
      label: 'Approvals',
      icon: UserCheck,
      color: 'text-purple-400',
      count: pendingApprovalsCount,
      countColor: 'bg-purple-600',
    },
    { id: 'audit-logs', label: 'Audit Logs', icon: FileText, color: 'text-slate-400' },
    {
      id: 'alerts',
      label: 'Security Alerts',
      icon: Bell,
      color: 'text-rose-400',
      count: criticalAlertsCount,
      countColor: 'bg-rose-600',
    },
    { id: 'behavior', label: 'Behavior Analysis', icon: Activity, color: 'text-indigo-400' },
    { id: 'agent-mgmt', label: 'Agent Management', icon: Sliders, color: 'text-blue-400' },
    { id: 'settings', label: 'Settings', icon: Settings, color: 'text-slate-400' },
  ];

  return (
    <aside className="w-64 bg-[#080E1C] border-r border-slate-800/80 flex flex-col flex-shrink-0 h-screen select-none z-20">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 ring-1 ring-cyan-400/40">
            <span className="font-extrabold text-white tracking-wider text-base font-mono">AG</span>
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-bold text-white tracking-wide text-base">AgentGuard</span>
              <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/60">GATEWAY</span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium tracking-tight">Secure • Monitor • Control</p>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <div className="px-3 pb-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
          Core Gateway
        </div>
        {navItems.slice(0, 3).map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all group ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-950/80 to-blue-950/40 text-cyan-300 border border-cyan-700/50 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-cyan-400' : item.color}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded font-mono ${
                  item.badge === 'DEMO' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/50' : 'bg-rose-950 text-rose-400 border border-rose-800/50'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        <div className="px-3 pt-4 pb-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
          Governance & Monitoring
        </div>
        {navItems.slice(3).map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all group ${
                isActive
                  ? 'bg-gradient-to-r from-blue-950/70 to-slate-900 text-blue-300 border border-blue-700/50'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-blue-400' : item.color}`} />
                <span>{item.label}</span>
              </div>
              {Boolean(item.count) && (
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full text-white ${item.countColor}`}>
                  {item.count}
                </span>
              )}
            </button>
          );
        })}

        {/* Presentation & CLI Quick Tools */}
        <div className="pt-3 space-y-1.5">
          <div className="px-3 pb-1 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            Presentation & Tools
          </div>
          <button
            onClick={() => setPitchDeckModalOpen(true)}
            className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-semibold bg-amber-950/40 border border-amber-800/40 text-amber-300 hover:bg-amber-900/40 hover:text-white transition-colors"
          >
            <Presentation className="w-4 h-4 text-amber-400" />
            <span>Pitch Deck / Slides</span>
          </button>

          <button
            onClick={() => setTerminalModalOpen(true)}
            className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-semibold bg-emerald-950/40 border border-emerald-800/40 text-emerald-300 hover:bg-emerald-900/40 hover:text-white transition-colors"
          >
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span>CLI Agent Runner</span>
          </button>

          <button
            onClick={() => setArchitectureModalOpen(true)}
            className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-semibold bg-purple-950/40 border border-purple-800/40 text-purple-300 hover:bg-purple-900/40 hover:text-white transition-colors"
          >
            <Layers className="w-4 h-4 text-purple-400" />
            <span>11-Service Blueprint</span>
          </button>
        </div>
      </div>

      {/* Footer: System Status & Profile */}
      <div className="p-3 border-t border-slate-800/80 bg-[#060B16] space-y-3">
        {/* Gateway Status Indicator */}
        <div className="flex items-center justify-between px-2 py-1.5 rounded-md bg-slate-900/60 border border-slate-800">
          <div className="flex items-center space-x-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-semibold text-slate-300">Gateway Online</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-800/40">
            TLS 1.3
          </span>
        </div>

        {/* Profile Card */}
        <div className="flex items-center justify-between px-2 pt-1">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-600 to-blue-500 flex items-center justify-center font-bold text-white text-xs">
              SA
            </div>
            <div>
              <div className="text-xs font-semibold text-white">Security Admin</div>
              <div className="text-[10px] text-slate-400">admin@agentguard.sec</div>
            </div>
          </div>
          <button
            title="Emergency Kill Switch"
            onClick={() => setKillSwitchModal({ open: true, agent: agents[0] || null })}
            className="p-1.5 rounded-md bg-rose-950/60 text-rose-400 hover:bg-rose-900/80 hover:text-white transition-colors border border-rose-800/50"
          >
            <Power className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
};
