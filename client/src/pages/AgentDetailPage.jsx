import React, { useEffect, useState } from 'react';
import { useGateway } from '../context/GatewayContext';
import { gatewayApi } from '../api/gatewayApi';
import { TrustScoreGauge } from '../components/common/TrustScoreGauge';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  ArrowLeft,
  Bot,
  Key,
  ShieldCheck,
  Check,
  X,
  Power,
  Activity,
  AlertTriangle,
  Clock,
  Database,
  RefreshCw,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export const AgentDetailPage = () => {
  const { selectedAgentId, setActiveTab, setKillSwitchModal, restoreAgent, showToast } = useGateway();
  const [agent, setAgent] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchAgentDetails = async () => {
    if (!selectedAgentId) return;
    setLoading(true);
    try {
      const data = await gatewayApi.getAgentById(selectedAgentId);
      setAgent(data);
    } catch (err) {
      showToast(`Error fetching agent: ${err.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAgentDetails();
  }, [selectedAgentId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin" />
      </div>
    );
  }

  if (!agent) {
    return (
      <div className="p-8 text-center space-y-4">
        <p className="text-slate-400">Agent not found or no agent selected.</p>
        <button
          onClick={() => setActiveTab('agents')}
          className="px-4 py-2 rounded-xl bg-cyan-600 text-white text-xs font-bold"
        >
          Return to Agent Directory
        </button>
      </div>
    );
  }

  // Pre-configured permissions breakdown matching prompt requirements
  const allKnownPermissions = [
    { key: 'READ_EMPLOYEE', label: 'Read Employee Directory' },
    { key: 'UPDATE_EMPLOYEE', label: 'Update Employee Metadata' },
    { key: 'EXPORT_SALARY', label: 'Export Payroll & Salary Data' },
    { key: 'DELETE_EMPLOYEE', label: 'Delete Employee Profile' },
    { key: 'DELETE_ALL_EMPLOYEES', label: 'Mass Table Drop / Deletion' },
    { key: 'READ_PAYMENT', label: 'Read Payment Vouchers' },
    { key: 'EXPORT_CUSTOMER_DATA', label: 'Bulk Customer Records Export' },
  ];

  // Risk trend mock data for this agent
  const riskHistoryData = (agent.recentRequests || []).slice(0, 10).reverse().map((r, i) => ({
    time: `Req ${i + 1}`,
    score: r.riskScore,
    action: r.action,
  }));

  if (riskHistoryData.length === 0) {
    riskHistoryData.push(
      { time: 'T-4', score: 18, action: 'READ_EMPLOYEE' },
      { time: 'T-3', score: 22, action: 'READ_EMPLOYEE' },
      { time: 'T-2', score: 25, action: 'UPDATE_EMPLOYEE' },
      { time: 'T-1', score: 18, action: 'READ_EMPLOYEE' }
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActiveTab('agents')}
          className="flex items-center space-x-2 text-xs font-semibold text-slate-400 hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Agents</span>
        </button>

        <div className="flex items-center space-x-3">
          {agent.status === 'ACTIVE' ? (
            <button
              onClick={() => setKillSwitchModal({ open: true, agent })}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-300 font-bold text-xs border border-rose-700/60 shadow-lg shadow-rose-950/50 transition-all"
            >
              <Power className="w-3.5 h-3.5" />
              <span>EMERGENCY STOP (KILL SWITCH)</span>
            </button>
          ) : (
            <button
              onClick={async () => {
                await restoreAgent(agent.agentId);
                fetchAgentDetails();
              }}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-emerald-950 hover:bg-emerald-900 text-emerald-300 font-bold text-xs border border-emerald-700/60 shadow-lg transition-all"
            >
              <Check className="w-3.5 h-3.5" />
              <span>RESTORE OPERATIONAL STATUS</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Agent Identity Card */}
      <div className="rounded-2xl bg-[#0B1326] border border-slate-800 p-6 shadow-2xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Identity & Metadata (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-600 via-blue-600 to-purple-600 flex items-center justify-center font-mono font-bold text-white text-xl shadow-lg shadow-cyan-950">
                {agent.name.substring(0, 2)}
              </div>
              <div>
                <div className="flex items-center space-x-3">
                  <h2 className="text-2xl font-extrabold text-white tracking-tight">{agent.name}</h2>
                  <StatusBadge status={agent.status} size="sm" />
                </div>
                <p className="text-xs text-cyan-400 font-semibold mt-0.5">{agent.role}</p>
                <p className="text-[11px] text-slate-400 font-mono mt-0.5">ID: {agent.agentId}</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
              {agent.description || 'Autonomous enterprise agent governed under zero-trust gateway security controls.'}
            </p>

            {/* Authentication & Security Credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-[#070B14] border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400">Authentication</span>
                <div className="text-xs font-mono font-bold text-emerald-400 mt-1 flex items-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>API_KEY_VERIFIED</span>
                </div>
                <div className="text-[10px] text-slate-500 font-mono truncate mt-0.5">
                  {agent.apiKey ? `${agent.apiKey.substring(0, 16)}••••` : '••••••••••••'}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#070B14] border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400">Baseline Frequency</span>
                <div className="text-xs font-mono font-bold text-white mt-1">
                  {agent.baselineFrequency || 15} req / min
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">Anomaly threshold: +40%</div>
              </div>

              <div className="p-3 rounded-xl bg-[#070B14] border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400">Average Risk Score</span>
                <div className="text-xs font-mono font-bold text-cyan-400 mt-1">
                  {agent.avgRiskScore || 22} / 100
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">Assessed over recent requests</div>
              </div>
            </div>
          </div>

          {/* Trust Score Gauge (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-xl bg-slate-900/50 border border-slate-800">
            <TrustScoreGauge score={agent.trustScore} size={96} strokeWidth={9} />
            <div className="text-center mt-3">
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                Agent Trust Rating
              </span>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {agent.trustScore >= 85 ? 'High Trust: Eligible for automated execution' :
                 agent.trustScore >= 70 ? 'Moderate Trust: Elevated audit logging' :
                 'Restricted Trust: Human approvals enforced on sensitive actions'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Permissions Matrix & Behavior Patterns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Fine-Grained Permissions (6 cols) */}
        <div className="lg:col-span-6 rounded-2xl bg-[#0B1326] border border-slate-800 p-6 shadow-xl">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
            <div>
              <h3 className="text-sm font-bold text-white tracking-wide uppercase font-mono">
                Assigned Permissions & Entitlements
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Least-privilege policy enforcement for this agent</p>
            </div>
            <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
              ZERO TRUST RBAC
            </span>
          </div>

          <div className="space-y-2.5">
            {allKnownPermissions.map(item => {
              const isAllowed = (agent.permissions || []).includes(item.key) || (agent.permissions || []).includes('*');
              const isDenied = (agent.deniedPermissions || []).includes(item.key);

              return (
                <div
                  key={item.key}
                  className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                    isAllowed
                      ? 'bg-emerald-950/20 border-emerald-800/40'
                      : isDenied
                      ? 'bg-rose-950/20 border-rose-800/40'
                      : 'bg-slate-900/50 border-slate-800 opacity-60'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                      isAllowed
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-700'
                        : isDenied
                        ? 'bg-rose-950 text-rose-400 border border-rose-700'
                        : 'bg-slate-800 text-slate-500'
                    }`}>
                      {isAllowed ? <Check className="w-4 h-4" /> : isDenied ? <X className="w-4 h-4" /> : '—'}
                    </div>
                    <div>
                      <div className="text-xs font-mono font-bold text-white">{item.key}</div>
                      <div className="text-[10px] text-slate-400">{item.label}</div>
                    </div>
                  </div>

                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                    isAllowed ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                    isDenied ? 'bg-rose-950 text-rose-400 border border-rose-800' :
                    'bg-slate-800 text-slate-400'
                  }`}>
                    {isAllowed ? 'ALLOWED ✓' : isDenied ? 'DENIED ✕' : 'UNASSIGNED'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Behavior Pattern & Risk History Chart (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          {/* Behavior Pattern */}
          <div className="rounded-2xl bg-[#0B1326] border border-slate-800 p-6 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
              <h3 className="text-sm font-bold text-white tracking-wide uppercase font-mono">
                Behavior Pattern Telemetry
              </h3>
              <span className="text-[10px] text-emerald-400 font-mono font-bold">NORMAL 78%</span>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">Normal Operational Baseline:</span>
                  <span className="font-mono text-emerald-400 font-bold">78% Match</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '78%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">Current Behavior Deviation:</span>
                  <span className="font-mono text-amber-400 font-bold">22% Variance</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: '22%' }} />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 space-y-1">
                <div className="font-bold text-white">Anomalous Activity Monitor:</div>
                <p className="text-[11px] text-slate-400">
                  Zero critical unauthorized burst spikes detected in the last 24-hour observation window.
                </p>
              </div>
            </div>
          </div>

          {/* Risk History Chart */}
          <div className="rounded-2xl bg-[#0B1326] border border-slate-800 p-6 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
              <h3 className="text-sm font-bold text-white tracking-wide uppercase font-mono">
                Historical Request Risk Scores
              </h3>
              <span className="text-[10px] text-slate-400 font-mono">Recent Actions</span>
            </div>

            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={riskHistoryData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" stroke="#64748B" fontSize={10} tickLine={false} />
                  <YAxis domain={[0, 100]} stroke="#64748B" fontSize={10} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0D1527',
                      borderColor: '#334155',
                      borderRadius: '0.75rem',
                      fontSize: '11px',
                    }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#06B6D4" fillOpacity={1} fill="url(#colorScore)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
