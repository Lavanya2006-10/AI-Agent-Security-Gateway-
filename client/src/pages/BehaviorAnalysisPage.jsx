import React, { useState } from 'react';
import { useGateway } from '../context/GatewayContext';
import {
  Activity,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ShieldAlert,
  ArrowRight,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

export const BehaviorAnalysisPage = () => {
  const { agents, setActiveTab } = useGateway();
  const [selectedAgentId, setSelectedAgentId] = useState('agt_supp_03');

  const selectedAgent = agents.find(a => a.agentId === selectedAgentId) || agents[0];

  // Frequency baseline comparison data
  const frequencyTelemetry = [
    { time: '10:00', baseline: 15, actual: 14 },
    { time: '10:15', baseline: 15, actual: 18 },
    { time: '10:30', baseline: 15, actual: 22 },
    { time: '10:45', baseline: 15, actual: 38 }, // Spike!
    { time: '11:00', baseline: 15, actual: 29 },
    { time: '11:15', baseline: 15, actual: 16 },
  ];

  // Deviation metrics
  const normalScore = 78;
  const deviationScore = 22;
  const isAnomalous = deviationScore >= 20;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-950 text-indigo-400 font-mono text-[10px] font-bold border border-indigo-800">
              SERVICE 5
            </span>
            <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center space-x-2">
              <span>Behavioral Analysis Service</span>
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time profiling of agent query frequency, action entropy, pattern deviation, and statistical anomalies
          </p>
        </div>

        {/* Agent Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400 font-semibold">Inspect Agent:</span>
          <select
            value={selectedAgentId}
            onChange={(e) => setSelectedAgentId(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-[#0B1326] border border-slate-700 text-xs text-white font-mono focus:outline-none focus:border-cyan-500"
          >
            {agents.map(a => (
              <option key={a.agentId} value={a.agentId}>{a.name} ({a.role})</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Deviation Gauge & Anomaly Alert */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Deviation Scores (7 cols) */}
        <div className="md:col-span-7 rounded-2xl bg-[#0B1326] border border-slate-800 p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
              <h3 className="text-base font-bold text-white tracking-tight">
                Statistical Deviation Index
              </h3>
              <span className="text-xs font-mono font-bold text-cyan-400">
                Window: Rolling 60s
              </span>
            </div>

            <div className="space-y-6">
              {/* Normal Behavior Metric */}
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-slate-300 font-bold">Normal Baseline Alignment:</span>
                  <span className="font-mono text-emerald-400 font-extrabold text-sm">{normalScore}%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-600 to-teal-400 rounded-full transition-all duration-1000" style={{ width: `${normalScore}%` }} />
                </div>
              </div>

              {/* Current Deviation Metric */}
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-slate-300 font-bold">Current Behavioral Deviation:</span>
                  <span className="font-mono text-amber-400 font-extrabold text-sm">{deviationScore}%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-amber-600 to-orange-500 rounded-full transition-all duration-1000" style={{ width: `${deviationScore}%` }} />
                </div>
              </div>
            </div>
          </div>

          {/* Anomaly Detection Status Banner */}
          <div className="mt-6 p-4 rounded-xl bg-amber-950/30 border border-amber-600/60 flex items-center space-x-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0" />
            <div>
              <div className="text-xs font-bold text-amber-300">
                {isAnomalous ? 'Anomalous behavior detected' : 'Operating within nominal baseline'}
              </div>
              <p className="text-[11px] text-slate-300 mt-0.5">
                Current query burst rate exceeded the 15 req/min threshold during the 10:45 window.
              </p>
            </div>
          </div>
        </div>

        {/* Agent Telemetry Card (5 cols) */}
        <div className="md:col-span-5 rounded-2xl bg-[#0B1326] border border-slate-800 p-6 shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white tracking-tight pb-4 border-b border-slate-800 mb-4">
              Agent Telemetry Profile
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center">
                <span className="text-slate-400">Target Agent:</span>
                <span className="font-mono font-bold text-white">{selectedAgent?.name}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center">
                <span className="text-slate-400">Normal Request Frequency:</span>
                <span className="font-mono font-bold text-cyan-400">{selectedAgent?.baselineFrequency || 15} req/min</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center">
                <span className="text-slate-400">Current Observed Frequency:</span>
                <span className="font-mono font-bold text-amber-400">22 req/min (+46%)</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center">
                <span className="text-slate-400">Failed Auth Attempts:</span>
                <span className="font-mono font-bold text-emerald-400">0</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center">
                <span className="text-slate-400">Permission Violations:</span>
                <span className="font-mono font-bold text-rose-400">1 (Logged)</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('attack-simulator')}
            className="w-full mt-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors border border-slate-700"
          >
            Simulate Flooding Attack
          </button>
        </div>
      </div>

      {/* Frequency Over Time Chart */}
      <div className="rounded-2xl bg-[#0B1326] border border-slate-800 p-6 shadow-xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Request Frequency Telemetry: Baseline vs Actual
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Detects sudden automated looping and burst anomalies</p>
          </div>
          <div className="flex items-center space-x-4 text-xs font-mono">
            <span className="text-slate-400 flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-500" />
              <span>Baseline (15 req/m)</span>
            </span>
            <span className="text-cyan-400 flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>Actual Frequency</span>
            </span>
          </div>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={frequencyTelemetry}>
              <defs>
                <linearGradient id="freqColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="time" stroke="#64748B" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0D1527',
                  borderColor: '#334155',
                  borderRadius: '0.75rem',
                  fontSize: '12px',
                }}
              />
              <Area type="monotone" dataKey="actual" stroke="#06B6D4" fillOpacity={1} fill="url(#freqColor)" strokeWidth={2} />
              <Area type="monotone" dataKey="baseline" stroke="#64748B" strokeDasharray="4 4" fillOpacity={0} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
