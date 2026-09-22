import React, { useState } from 'react';
import { useGateway } from '../context/GatewayContext';
import { gatewayApi } from '../api/gatewayApi';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  Sliders,
  Plus,
  Bot,
  Key,
  ShieldCheck,
  Check,
  X,
  Power,
  RefreshCw,
} from 'lucide-react';

const ALL_PERMISSIONS = [
  'READ_EMPLOYEE',
  'UPDATE_EMPLOYEE',
  'READ_PAYMENT',
  'CREATE_PAYMENT',
  'EXPORT_SALARY',
  'EXPORT_CUSTOMER_DATA',
  'READ_PUBLIC',
  'DELETE_EMPLOYEE',
  'DELETE_ALL_EMPLOYEES',
];

export const AgentManagementPage = () => {
  const { agents, showToast, refreshData, setKillSwitchModal, restoreAgent } = useGateway();

  const [name, setName] = useState('');
  const [role, setRole] = useState('Assistant AI');
  const [trustScore, setTrustScore] = useState(85);
  const [description, setDescription] = useState('');
  const [selectedPermissions, setSelectedPermissions] = useState(['READ_PUBLIC', 'READ_EMPLOYEE']);
  const [selectedDenied, setSelectedDenied] = useState(['DELETE_ALL_EMPLOYEES']);
  const [submitting, setSubmitting] = useState(false);

  const togglePermission = (perm) => {
    if (selectedPermissions.includes(perm)) {
      setSelectedPermissions(selectedPermissions.filter(p => p !== perm));
    } else {
      setSelectedPermissions([...selectedPermissions, perm]);
    }
  };

  const toggleDenied = (perm) => {
    if (selectedDenied.includes(perm)) {
      setSelectedDenied(selectedDenied.filter(p => p !== perm));
    } else {
      setSelectedDenied([...selectedDenied, perm]);
    }
  };

  const handleRegisterAgent = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('Agent Name is required', 'warning');
      return;
    }

    setSubmitting(true);
    try {
      const created = await gatewayApi.createAgent({
        name,
        role,
        trustScore: Number(trustScore),
        description,
        permissions: selectedPermissions,
        deniedPermissions: selectedDenied,
      });

      showToast(`Agent '${created.name}' registered with generated API key!`, 'success');
      setName('');
      setDescription('');
      await refreshData();
    } catch (err) {
      showToast(`Registration failed: ${err.message}`, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center space-x-2">
          <span>Agent Management & Governance</span>
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Register new autonomous entities, provision API credentials, configure fine-grained permissions, and manage lifecycle status
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Registration Form (7 cols) */}
        <form onSubmit={handleRegisterAgent} className="lg:col-span-7 rounded-2xl bg-[#0B1326] border border-slate-800 p-6 shadow-xl space-y-4">
          <div className="flex items-center space-x-2 pb-4 border-b border-slate-800">
            <Plus className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white tracking-tight">
              Register New Autonomous Agent
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Agent Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sales-Copilot-01"
                className="w-full px-3.5 py-2 rounded-xl bg-[#070B14] border border-slate-700 text-white font-mono text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Assigned Enterprise Role *
              </label>
              <input
                type="text"
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Lead Qualification Specialist"
                className="w-full px-3.5 py-2 rounded-xl bg-[#070B14] border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {/* Trust Score Slider */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Initial Trust Score
              </label>
              <span className="font-mono font-bold text-cyan-400 text-xs">{trustScore} / 100</span>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              value={trustScore}
              onChange={(e) => setTrustScore(e.target.value)}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
              Description / Intended Scope
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Handles customer inbound chats and summaries"
              className="w-full px-3.5 py-2 rounded-xl bg-[#070B14] border border-slate-700 text-white text-xs focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* Allowed Permissions Checkboxes */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Allowed Entitlements (Least Privilege):
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {ALL_PERMISSIONS.map(p => {
                const checked = selectedPermissions.includes(p);
                return (
                  <button
                    type="button"
                    key={p}
                    onClick={() => togglePermission(p)}
                    className={`px-2.5 py-2 rounded-xl border text-[11px] font-mono font-semibold flex items-center justify-between transition-colors ${
                      checked
                        ? 'bg-emerald-950/60 border-emerald-600/70 text-emerald-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="truncate">{p}</span>
                    {checked && <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 ml-1" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Explicit Denied Checkboxes */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Explicit Deny Guardrails (Strict Blocks):
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {ALL_PERMISSIONS.slice(3).map(p => {
                const checked = selectedDenied.includes(p);
                return (
                  <button
                    type="button"
                    key={p}
                    onClick={() => toggleDenied(p)}
                    className={`px-2.5 py-2 rounded-xl border text-[11px] font-mono font-semibold flex items-center justify-between transition-colors ${
                      checked
                        ? 'bg-rose-950/60 border-rose-600/70 text-rose-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="truncate">{p}</span>
                    {checked && <X className="w-3.5 h-3.5 text-rose-400 flex-shrink-0 ml-1" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-950/50 transition-all"
            >
              <Bot className="w-4 h-4" />
              <span>{submitting ? 'GENERATING CREDENTIALS...' : 'Register & Provision Agent'}</span>
            </button>
          </div>
        </form>

        {/* Registered Agents List with Kill Switch Controls (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl bg-[#0B1326] border border-slate-800 p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
              <h3 className="text-base font-bold text-white tracking-tight">
                Live Agents Governance
              </h3>
              <span className="text-xs font-mono text-cyan-400">{agents.length} Entities</span>
            </div>

            <div className="space-y-3 max-h-[560px] overflow-y-auto pr-1">
              {agents.map(agent => (
                <div
                  key={agent.agentId}
                  className={`p-3.5 rounded-xl border flex items-center justify-between transition-all ${
                    agent.status === 'DISABLED'
                      ? 'bg-rose-950/20 border-rose-800/40 opacity-70'
                      : 'bg-slate-900/70 border-slate-800'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold font-mono text-white">{agent.name}</span>
                      <StatusBadge status={agent.status} size="xs" showIcon={false} />
                    </div>
                    <div className="text-[11px] text-cyan-400">{agent.role}</div>
                    <div className="text-[10px] text-slate-500 font-mono">
                      Trust: {agent.trustScore}/100 • {agent.permissions?.length || 0} permissions
                    </div>
                  </div>

                  <div>
                    {agent.status === 'ACTIVE' ? (
                      <button
                        onClick={() => setKillSwitchModal({ open: true, agent })}
                        className="px-2.5 py-1.5 rounded-lg bg-rose-950 hover:bg-rose-900 text-rose-300 font-bold text-[10px] font-mono border border-rose-800/60 transition-colors flex items-center space-x-1"
                        title="Emergency Disable"
                      >
                        <Power className="w-3 h-3 text-rose-400" />
                        <span>DISABLE</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => restoreAgent(agent.agentId)}
                        className="px-2.5 py-1.5 rounded-lg bg-emerald-950 hover:bg-emerald-900 text-emerald-300 font-bold text-[10px] font-mono border border-emerald-800/60 transition-colors flex items-center space-x-1"
                      >
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span>RESTORE</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
