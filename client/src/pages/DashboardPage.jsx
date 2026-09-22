import React from 'react';
import { useGateway } from '../context/GatewayContext';
import { MetricCard } from '../components/common/MetricCard';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  Activity,
  ShieldCheck,
  Clock,
  Ban,
  ShieldAlert,
  Bot,
  PlayCircle,
  Zap,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  ExternalLink,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts';

export const DashboardPage = () => {
  const { stats, setActiveTab, setKillSwitchModal, agents } = useGateway();

  const riskDistribution = stats?.riskDistribution || [
    { name: 'Low Risk (0-30)', value: 72, color: '#10B981' },
    { name: 'Medium Risk (31-70)', value: 18, color: '#F59E0B' },
    { name: 'High Risk (71-89)', value: 7, color: '#8B5CF6' },
    { name: 'Critical (90-100)', value: 3, color: '#EF4444' },
  ];

  const timelineData = stats?.timelineData || [
    { time: '00:00', allowed: 42, blocked: 3, pending: 1 },
    { time: '04:00', allowed: 28, blocked: 1, pending: 0 },
    { time: '08:00', allowed: 185, blocked: 24, pending: 6 },
    { time: '12:00', allowed: 240, blocked: 38, pending: 8 },
    { time: '16:00', allowed: 290, blocked: 45, pending: 5 },
    { time: '20:00', allowed: 160, blocked: 22, pending: 3 },
  ];

  const liveEvents = stats?.liveEvents || [
    { id: '1', agentName: 'HR-Agent-01', action: 'READ_EMPLOYEE', riskScore: 18, decision: 'ALLOW', timeAgo: '2 sec ago' },
    { id: '2', agentName: 'Finance-Agent-02', action: 'EXPORT_SALARY', riskScore: 82, decision: 'PENDING_APPROVAL', timeAgo: '12 sec ago' },
    { id: '3', agentName: 'Support-Agent-03', action: 'DELETE_EMPLOYEES', riskScore: 97, decision: 'BLOCK', timeAgo: '28 sec ago' },
  ];

  return (
    <div className="space-y-6">
      {/* Hackathon Demo Quick Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-blue-950/80 via-[#0B1736] to-purple-950/80 border border-cyan-500/30 p-5 shadow-xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-400 font-mono text-[10px] font-bold border border-cyan-700">
                HACKATHON SHOWCASE
              </span>
              <h2 className="text-lg font-bold text-white tracking-wide">
                Live AI Agent Security Gateway Demonstration
              </h2>
            </div>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              Experience the 11-step zero-trust inspection pipeline in action: test safe queries, high-risk human approval triggers, and automatic policy-enforced blocks.
            </p>
          </div>

          <div className="flex items-center space-x-3 flex-shrink-0">
            <button
              onClick={() => setActiveTab('agent-simulator')}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-950/50 transition-all"
            >
              <PlayCircle className="w-4 h-4" />
              <span>Launch Agent Simulator</span>
            </button>
            <button
              onClick={() => setActiveTab('attack-simulator')}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-700 to-red-600 hover:from-rose-600 hover:to-red-500 text-white font-bold text-xs shadow-lg shadow-rose-950/50 transition-all"
            >
              <Zap className="w-4 h-4" />
              <span>Attack Simulator</span>
            </button>
          </div>
        </div>
      </div>

      {/* 6 Key Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <MetricCard
          title="Total Requests"
          value={stats?.totalRequests || 1284}
          icon={Activity}
          accentColor="cyan"
          subtitle="+14% from last hour"
          trend="+8.2%"
          trendPositive={true}
          onClick={() => setActiveTab('requests')}
        />
        <MetricCard
          title="Allowed"
          value={stats?.allowedRequests || 1071}
          icon={ShieldCheck}
          accentColor="green"
          subtitle="Direct / Verified Safe"
          trend="83.4%"
          trendPositive={true}
          onClick={() => setActiveTab('requests')}
        />
        <MetricCard
          title="Pending Approval"
          value={stats?.pendingApprovals || 23}
          icon={Clock}
          accentColor="purple"
          subtitle="Human Review Queue"
          trend="Action Req."
          trendPositive={false}
          onClick={() => setActiveTab('approvals')}
        />
        <MetricCard
          title="Blocked"
          value={stats?.blockedRequests || 190}
          icon={Ban}
          accentColor="red"
          subtitle="Threats Prevented"
          trend="14.8%"
          trendPositive={false}
          onClick={() => setActiveTab('requests')}
        />
        <MetricCard
          title="Avg Risk Score"
          value={stats?.averageRiskScore || 34}
          icon={ShieldAlert}
          accentColor="orange"
          subtitle="Moderate Threshold"
          trend="Target < 40"
          trendPositive={true}
          onClick={() => setActiveTab('risk-center')}
        />
        <MetricCard
          title="Active AI Agents"
          value={stats?.activeAgents || 12}
          icon={Bot}
          accentColor="blue"
          subtitle="Zero Rogue Entities"
          trend="100% Monitored"
          trendPositive={true}
          onClick={() => setActiveTab('agents')}
        />
      </div>

      {/* Middle Grid: Risk Overview Donut + Live Security Events */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Large Risk Overview (7 Cols) */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0B1326] border border-slate-800 p-6 shadow-xl relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-5">
              <div>
                <h3 className="text-base font-bold text-white tracking-tight flex items-center space-x-2">
                  <span>Risk Score Overview</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950/60 text-amber-400 border border-amber-800/40">
                    EXPLAINABLE ENGINE
                  </span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Continuous distribution of autonomous AI agent risk classifications
                </p>
              </div>
              <button
                onClick={() => setActiveTab('risk-center')}
                className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center space-x-1"
              >
                <span>View Engine</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Donut Chart + Legend */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-6 h-56 relative flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={riskDistribution}
                      innerRadius={65}
                      outerRadius={90}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {riskDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="#070B14" strokeWidth={2} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0D1527',
                        borderColor: '#334155',
                        borderRadius: '0.75rem',
                        fontSize: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center Label */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-xs uppercase font-bold text-slate-400">Avg Risk</span>
                  <span className="text-2xl font-extrabold font-mono text-white">
                    {stats?.averageRiskScore || 34}
                  </span>
                  <span className="text-[10px] text-amber-400 font-semibold font-mono">MEDIUM</span>
                </div>
              </div>

              {/* Legend with thresholds */}
              <div className="md:col-span-6 space-y-3">
                <div className="p-2.5 rounded-xl bg-emerald-950/20 border border-emerald-800/40 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <span className="w-3 h-3 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500" />
                    <div>
                      <div className="text-xs font-bold text-white">Low Risk (0 - 30)</div>
                      <div className="text-[10px] text-emerald-400 font-medium">Automatically ALLOW</div>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-extrabold text-white">72%</span>
                </div>

                <div className="p-2.5 rounded-xl bg-amber-950/20 border border-amber-800/40 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <span className="w-3 h-3 rounded-full bg-amber-500 shadow-sm shadow-amber-500" />
                    <div>
                      <div className="text-xs font-bold text-white">Medium Risk (31 - 70)</div>
                      <div className="text-[10px] text-amber-400 font-medium">ALLOW + MONITOR</div>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-extrabold text-white">18%</span>
                </div>

                <div className="p-2.5 rounded-xl bg-purple-950/20 border border-purple-800/40 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <span className="w-3 h-3 rounded-full bg-purple-500 shadow-sm shadow-purple-500" />
                    <div>
                      <div className="text-xs font-bold text-white">High Risk (71 - 89)</div>
                      <div className="text-[10px] text-purple-400 font-medium">HUMAN APPROVAL REQUIRED</div>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-extrabold text-white">7%</span>
                </div>

                <div className="p-2.5 rounded-xl bg-rose-950/20 border border-rose-800/40 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <span className="w-3 h-3 rounded-full bg-rose-500 shadow-sm shadow-rose-500" />
                    <div>
                      <div className="text-xs font-bold text-white">Critical (90 - 100)</div>
                      <div className="text-[10px] text-rose-400 font-medium">UNAUTHORIZED / BLOCK</div>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-extrabold text-white">3%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/60 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Authentication ≠ Authorization. Strict policy & risk gates enforced.</span>
            <span className="text-cyan-400 font-mono">Telemetry Active</span>
          </div>
        </div>

        {/* Live Security Events Panel (5 Cols) */}
        <div className="lg:col-span-5 rounded-2xl bg-[#0B1326] border border-slate-800 p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4">
              <div className="flex items-center space-x-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
                </span>
                <h3 className="text-base font-bold text-white tracking-tight">
                  Live Security Events
                </h3>
              </div>
              <button
                onClick={() => setActiveTab('audit-logs')}
                className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center space-x-1"
              >
                <span>View All Events</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Events List */}
            <div className="space-y-3">
              {liveEvents.map((evt, idx) => (
                <div
                  key={evt.id || idx}
                  className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-white font-mono">{evt.agentName}</span>
                      <span className="text-[10px] text-slate-500 font-mono">({evt.timeAgo || 'recent'})</span>
                    </div>
                    <StatusBadge status={evt.decision} size="xs" />
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <div className="font-mono text-cyan-400 font-semibold text-[11px] truncate max-w-[200px]">
                      {evt.action}
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <span className="text-[11px] text-slate-400">Risk:</span>
                      <span className={`font-mono font-bold text-xs ${
                        evt.riskScore <= 30 ? 'text-emerald-400' :
                        evt.riskScore <= 70 ? 'text-amber-400' :
                        evt.riskScore <= 89 ? 'text-purple-400' : 'text-rose-400'
                      }`}>
                        {evt.riskScore}/100
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Simulator CTA */}
          <div className="mt-5 pt-4 border-t border-slate-800">
            <button
              onClick={() => setActiveTab('agent-simulator')}
              className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all border border-slate-700"
            >
              <span>Test Live Event in Agent Simulator</span>
              <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Telemetry Charts: Requests Over Time & Agent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Requests Over Time Area Chart (8 Cols) */}
        <div className="lg:col-span-8 rounded-2xl bg-[#0B1326] border border-slate-800 p-6 shadow-xl">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-5">
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">
                Traffic & Decisions Over Time
              </h3>
              <p className="text-xs text-slate-400">Allowed vs Blocked vs Pending requests (24h window)</p>
            </div>
            <div className="flex items-center space-x-4 text-xs font-mono">
              <span className="flex items-center space-x-1.5 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Allowed</span>
              </span>
              <span className="flex items-center space-x-1.5 text-rose-400">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <span>Blocked</span>
              </span>
              <span className="flex items-center space-x-1.5 text-purple-400">
                <span className="w-2 h-2 rounded-full bg-purple-500" />
                <span>Pending</span>
              </span>
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData}>
                <defs>
                  <linearGradient id="colorAllowed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorBlocked" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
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
                <Area type="monotone" dataKey="allowed" stroke="#10B981" fillOpacity={1} fill="url(#colorAllowed)" strokeWidth={2} />
                <Area type="monotone" dataKey="blocked" stroke="#EF4444" fillOpacity={1} fill="url(#colorBlocked)" strokeWidth={2} />
                <Area type="monotone" dataKey="pending" stroke="#8B5CF6" fillOpacity={0.1} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Active Agents (4 Cols) */}
        <div className="lg:col-span-4 rounded-2xl bg-[#0B1326] border border-slate-800 p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-4">
              <h3 className="text-base font-bold text-white tracking-tight">
                Top Active Agents
              </h3>
              <button
                onClick={() => setActiveTab('agents')}
                className="text-xs font-semibold text-cyan-400 hover:text-cyan-300"
              >
                View All
              </button>
            </div>

            <div className="space-y-3.5">
              {(agents.slice(0, 4) || []).map(agent => (
                <div key={agent.agentId} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-950 text-blue-400 border border-blue-800 flex items-center justify-center font-bold text-xs">
                      {agent.name.substring(0, 2)}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">{agent.name}</div>
                      <div className="text-[10px] text-slate-400">{agent.role}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs font-bold font-mono text-cyan-400">
                      {agent.trustScore}/100
                    </div>
                    <div className="text-[9px] uppercase font-bold text-slate-500">Trust</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-800">
            <button
              onClick={() => setKillSwitchModal({ open: true, agent: agents[0] || null })}
              className="w-full py-2 rounded-xl bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 text-xs font-bold border border-rose-800/60 transition-colors"
            >
              Emergency Kill Switch Console
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
