import React, { useState } from 'react';
import { useGateway } from '../context/GatewayContext';
import { TrustScoreGauge } from '../components/common/TrustScoreGauge';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  Bot,
  ShieldCheck,
  Search,
  Plus,
  Power,
  Eye,
  Check,
  X,
  Sliders,
  Clock,
  Layers,
} from 'lucide-react';

export const AgentsPage = () => {
  const { agents, setSelectedAgentId, setActiveTab, setKillSwitchModal, restoreAgent, showToast } = useGateway();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');

  const filteredAgents = (agents || []).filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.agentId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'ALL' || agent.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleInspectAgent = (agentId) => {
    setSelectedAgentId(agentId);
    setActiveTab('agent-detail');
  };

  const handleToggleKillSwitch = async (agent) => {
    if (agent.status === 'ACTIVE') {
      setKillSwitchModal({ open: true, agent });
    } else {
      await restoreAgent(agent.agentId);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center space-x-2">
            <span>Enterprise AI Agent Directory</span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-blue-950 text-blue-400 border border-blue-800">
              {agents.length} AGENTS REGISTERED
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Governed autonomous agents authenticated with API keys, trust scores, and granular least-privilege policies
          </p>
        </div>

        <button
          onClick={() => setActiveTab('agent-mgmt')}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs shadow-md transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Register New AI Agent</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-[#0B1326] border border-slate-800">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search agents by name, role, ID..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#070B14] border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <span className="text-xs text-slate-400 font-semibold">Status:</span>
          {['ALL', 'ACTIVE', 'DISABLED'].map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold font-mono transition-colors ${
                filterStatus === status
                  ? 'bg-cyan-950 text-cyan-400 border border-cyan-800'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {filteredAgents.map(agent => (
          <div
            key={agent.agentId}
            className={`rounded-2xl bg-[#0B1326] border p-5 shadow-xl transition-all duration-300 flex flex-col justify-between hover:border-cyan-500/50 hover:shadow-cyan-950/40 ${
              agent.status === 'DISABLED' ? 'border-rose-900/60 bg-rose-950/10' : 'border-slate-800'
            }`}
          >
            <div>
              {/* Card Top: Name, Status, Gauge */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-sm font-bold text-white font-mono">{agent.name}</h3>
                  </div>
                  <p className="text-[11px] font-semibold text-cyan-400 mt-0.5">{agent.role}</p>
                  <p className="text-[10px] text-slate-500 font-mono mt-0.5">{agent.agentId}</p>
                </div>

                <StatusBadge status={agent.status} size="xs" />
              </div>

              {/* Trust Score circular gauge */}
              <div className="py-4 my-2 flex items-center justify-center border-y border-slate-800/80">
                <TrustScoreGauge score={agent.trustScore} size={70} strokeWidth={7} />
              </div>

              {/* Permissions Snapshot */}
              <div className="space-y-1.5 mb-3">
                <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                  Granted Entitlements:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(agent.permissions || []).slice(0, 3).map(p => (
                    <span key={p} className="inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-800/50 text-[10px] font-mono">
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span>{p}</span>
                    </span>
                  ))}
                  {(agent.permissions || []).length > 3 && (
                    <span className="text-[10px] text-slate-400 font-mono py-0.5 px-1.5">
                      +{(agent.permissions || []).length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Denied Permissions */}
              {(agent.deniedPermissions || []).length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                    Strictly Denied:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {agent.deniedPermissions.slice(0, 2).map(p => (
                      <span key={p} className="inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-rose-950/60 text-rose-400 border border-rose-800/50 text-[10px] font-mono">
                        <X className="w-3 h-3 text-rose-400" />
                        <span>{p}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Actions Bar */}
            <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
              <button
                onClick={() => handleInspectAgent(agent.agentId)}
                className="flex-1 flex items-center justify-center space-x-1.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors border border-slate-700"
              >
                <Eye className="w-3.5 h-3.5 text-cyan-400" />
                <span>View Details</span>
              </button>

              <button
                onClick={() => handleToggleKillSwitch(agent)}
                title={agent.status === 'ACTIVE' ? 'Emergency Kill Switch' : 'Restore Agent'}
                className={`p-2 rounded-xl border transition-colors ${
                  agent.status === 'ACTIVE'
                    ? 'bg-rose-950/50 hover:bg-rose-900/80 text-rose-400 border-rose-800/60'
                    : 'bg-emerald-950/50 hover:bg-emerald-900/80 text-emerald-400 border-emerald-800/60'
                }`}
              >
                <Power className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
