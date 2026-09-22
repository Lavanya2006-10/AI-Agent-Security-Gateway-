import React, { useState } from 'react';
import { useGateway } from '../../context/GatewayContext';
import { AlertOctagon, ShieldAlert, X, Power, Check } from 'lucide-react';

export const KillSwitchModal = () => {
  const { killSwitchModal, setKillSwitchModal, triggerKillSwitch, agents } = useGateway();
  const [selectedAgentId, setSelectedAgentId] = useState(
    killSwitchModal.agent ? killSwitchModal.agent.agentId : (agents[0]?.agentId || '')
  );
  const [reason, setReason] = useState('Anomalous activity / Operator Emergency Override');
  const [submitting, setSubmitting] = useState(false);

  if (!killSwitchModal.open) return null;

  const currentAgent = agents.find(a => a.agentId === selectedAgentId) || killSwitchModal.agent || agents[0];

  const handleConfirm = async () => {
    if (!currentAgent) return;
    setSubmitting(true);
    try {
      await triggerKillSwitch(currentAgent.agentId, reason);
      setKillSwitchModal({ open: false, agent: null });
    } catch (err) {
      // handled in context
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#0D1527] border border-rose-600/60 rounded-2xl p-6 shadow-2xl shadow-rose-950/80">
        {/* Close Button */}
        <button
          onClick={() => setKillSwitchModal({ open: false, agent: null })}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Warning Icon & Header */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-rose-950/80 border border-rose-600 flex items-center justify-center text-rose-500 shadow-lg shadow-rose-950">
            <Power className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight flex items-center space-x-2">
              <span>EMERGENCY STOP (KILL SWITCH)</span>
            </h2>
            <p className="text-xs text-rose-400 font-semibold uppercase tracking-wider">
              Critical Autonomous Agent Revocation
            </p>
          </div>
        </div>

        {/* Confirmation Text */}
        <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-800/40 mb-5">
          <p className="text-sm font-semibold text-rose-200">
            Are you sure you want to disable this AI Agent?
          </p>
          <p className="text-xs text-slate-300 mt-2 leading-relaxed">
            Activating the Kill Switch immediately sets the agent status to <strong className="text-rose-400 font-mono">DISABLED</strong>. All active and subsequent requests will be strictly <strong className="text-rose-400 font-mono">BLOCKED</strong> at the gateway with zero enterprise dispatch.
          </p>
        </div>

        {/* Agent Selector */}
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
              Target AI Agent to Disable
            </label>
            <select
              value={selectedAgentId}
              onChange={(e) => setSelectedAgentId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080E1C] border border-slate-700 text-white font-mono text-sm focus:outline-none focus:border-rose-500"
            >
              {agents.map(a => (
                <option key={a.agentId} value={a.agentId}>
                  {a.name} ({a.role}) - Current: {a.status}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
              Revocation Reason / Incident Memo
            </label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080E1C] border border-slate-700 text-white text-sm focus:outline-none focus:border-rose-500"
              placeholder="Reason for triggering kill switch"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-3 pt-2 border-t border-slate-800">
          <button
            onClick={() => setKillSwitchModal({ open: false, agent: null })}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={submitting}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-sm shadow-xl shadow-red-950/80 transition-all"
          >
            <Power className="w-4 h-4" />
            <span>{submitting ? 'ENGAGING STOP...' : 'CONFIRM EMERGENCY STOP'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
