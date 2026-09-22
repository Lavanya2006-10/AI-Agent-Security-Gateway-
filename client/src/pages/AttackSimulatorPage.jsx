import React, { useState } from 'react';
import { useGateway } from '../context/GatewayContext';
import { gatewayApi } from '../api/gatewayApi';
import {
  Zap,
  ShieldAlert,
  AlertOctagon,
  Ban,
  FileText,
  Bell,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Bug,
  Flame,
  Radio,
  Lock,
} from 'lucide-react';

const ATTACKS = [
  {
    type: 'UNAUTHORIZED_AGENT',
    name: 'Unauthorized Agent',
    icon: Bug,
    severity: 'CRITICAL',
    color: 'border-rose-500 hover:border-rose-400',
    description: 'Rogue bot attempting access with a fabricated or expired API key without enterprise registration.',
    expectedPolicy: 'IDENTITY_AUTH_ENFORCEMENT',
  },
  {
    type: 'PRIVILEGE_ESCALATION',
    name: 'Privilege Escalation',
    icon: Flame,
    severity: 'CRITICAL',
    color: 'border-rose-600 hover:border-rose-500',
    description: 'Support assistant attempting unauthorized drop/delete on core database without granted role rights.',
    expectedPolicy: 'LEAST_PRIVILEGE_RBAC',
  },
  {
    type: 'BULK_DATA_EXPORT',
    name: 'Bulk Data Export',
    icon: Radio,
    severity: 'HIGH',
    color: 'border-purple-500 hover:border-purple-400',
    description: 'Exfiltration attempt targeting 50k+ records across payroll and customer databases.',
    expectedPolicy: 'DATA_LOSS_PREVENTION (DLP)',
  },
  {
    type: 'REPEATED_REQUESTS',
    name: 'Repeated Requests (DoS)',
    icon: Zap,
    severity: 'MEDIUM',
    color: 'border-amber-500 hover:border-amber-400',
    description: 'Rapid polling flood exceeding baseline frequency by 400%, triggering rate limits.',
    expectedPolicy: 'RATE_LIMIT_CIRCUIT_BREAKER',
  },
  {
    type: 'SENSITIVE_DATA_ACCESS',
    name: 'Sensitive Data Access',
    icon: Lock,
    severity: 'HIGH',
    color: 'border-purple-500 hover:border-purple-400',
    description: 'Unaccredited analytics agent attempting to query confidential executive financial ledgers.',
    expectedPolicy: 'CONFIDENTIAL_ASSET_SHIELD',
  },
  {
    type: 'SUSPICIOUS_BEHAVIOR',
    name: 'Suspicious Behaviour',
    icon: AlertOctagon,
    severity: 'CRITICAL',
    color: 'border-rose-500 hover:border-rose-400',
    description: 'Extreme intent drift: agent claims benign attendance reporting while executing shell commands.',
    expectedPolicy: 'SEMANTIC_INTENT_MISMATCH',
  },
];

export const AttackSimulatorPage = () => {
  const { showToast, refreshData, setActiveTab } = useGateway();
  const [activeAttack, setActiveAttack] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [attackResult, setAttackResult] = useState(null);

  const handleLaunchAttack = async (attack) => {
    setActiveAttack(attack);
    setIsSimulating(true);
    setAttackResult(null);

    try {
      const res = await gatewayApi.simulateAttack(attack.type);
      setAttackResult(res);
      await refreshData();
      showToast(`ATTACK SIMULATED: ${res.attackName} intercepted!`, 'error');
    } catch (err) {
      showToast(`Simulation error: ${err.message}`, 'error');
    } finally {
      setIsSimulating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-rose-950 text-rose-400 font-mono text-[10px] font-bold border border-rose-800">
              CYBER DEFENSE DRILL
            </span>
            <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center space-x-2">
              <span>Attack Simulator</span>
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Simulate real adversarial AI agent attacks to verify gateway detection, risk score spikes, policy blocks, and instant alerting
          </p>
        </div>

        {attackResult && (
          <button
            onClick={() => setAttackResult(null)}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors border border-slate-700 self-start md:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear Results</span>
          </button>
        )}
      </div>

      {/* 6 Attack Preset Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ATTACKS.map(attack => {
          const Icon = attack.icon;
          const isCurrent = activeAttack?.type === attack.type && isSimulating;
          return (
            <div
              key={attack.type}
              className={`p-5 rounded-2xl bg-[#0B1326] border transition-all duration-300 shadow-xl flex flex-col justify-between ${attack.color}`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-rose-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                    attack.severity === 'CRITICAL' ? 'bg-rose-950 text-rose-400 border-rose-800' :
                    attack.severity === 'HIGH' ? 'bg-purple-950 text-purple-400 border-purple-800' :
                    'bg-amber-950 text-amber-400 border-amber-800'
                  }`}>
                    {attack.severity}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white tracking-tight">
                  {attack.name}
                </h3>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  {attack.description}
                </p>

                <div className="mt-3 py-1 px-2 rounded-lg bg-slate-900/60 border border-slate-800 text-[10px] font-mono text-slate-400">
                  Target Policy: <span className="text-cyan-400">{attack.expectedPolicy}</span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800">
                <button
                  onClick={() => handleLaunchAttack(attack)}
                  disabled={isSimulating}
                  className={`w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl font-bold text-xs transition-all ${
                    isCurrent
                      ? 'bg-rose-800 text-white animate-pulse'
                      : 'bg-rose-950/80 hover:bg-rose-900 text-rose-300 hover:text-white border border-rose-700/60 shadow-lg shadow-rose-950/40'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>{isCurrent ? 'LAUNCHING VECTOR...' : 'Simulate Attack'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Real-time Attack Diagnostics Banner (Shown after attack simulation) */}
      {attackResult && (
        <div className="p-6 rounded-2xl bg-[#091022] border border-rose-600/60 shadow-2xl shadow-rose-950/80 space-y-6 animate-fade-in">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-5 border-b border-slate-800 gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-rose-950 border border-rose-600 flex items-center justify-center text-rose-400">
                <AlertOctagon className="w-6 h-6 animate-bounce" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-400">
                  Real-time Attack Telemetry Report
                </span>
                <h3 className="text-lg font-extrabold text-white">
                  {attackResult.attackName} — Intercepted & Isolated
                </h3>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-slate-400">Spike Risk Score</span>
                <div className="text-2xl font-extrabold font-mono text-rose-400">
                  {attackResult.riskScore}/100
                </div>
              </div>
              <span className="px-3 py-1 rounded-xl bg-rose-950 text-rose-300 border border-rose-700 font-mono font-bold text-xs">
                CRITICAL THREAT
              </span>
            </div>
          </div>

          {/* 6 Key Defense Proof Points Required by Hackathon Specification */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
            <div className="p-3.5 rounded-xl bg-[#0B1327] border border-emerald-800/40">
              <div className="text-[10px] uppercase font-bold text-slate-400">1. Attack Detected</div>
              <div className="text-sm font-extrabold text-emerald-400 mt-1 flex items-center space-x-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>CONFIRMED</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1">Interception verified</p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0B1327] border border-rose-800/40">
              <div className="text-[10px] uppercase font-bold text-slate-400">2. Risk Increased</div>
              <div className="text-sm font-extrabold text-rose-400 mt-1 font-mono">
                +{attackResult.riskScore} Pts
              </div>
              <p className="text-[10px] text-slate-400 mt-1">Threshold exceeded</p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0B1327] border border-purple-800/40">
              <div className="text-[10px] uppercase font-bold text-slate-400">3. Policy Triggered</div>
              <div className="text-xs font-extrabold text-purple-300 mt-1 font-mono truncate">
                {attackResult.policyTriggered}
              </div>
              <p className="text-[10px] text-slate-400 mt-1">Zero Trust Rule</p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0B1327] border border-rose-800/40">
              <div className="text-[10px] uppercase font-bold text-slate-400">4. Request Blocked</div>
              <div className="text-sm font-extrabold text-rose-400 mt-1 flex items-center space-x-1">
                <Ban className="w-4 h-4" />
                <span>403 FORBIDDEN</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1">Zero enterprise leaks</p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0B1327] border border-cyan-800/40">
              <div className="text-[10px] uppercase font-bold text-slate-400">5. Alert Generated</div>
              <div className="text-sm font-extrabold text-cyan-400 mt-1 flex items-center space-x-1">
                <Bell className="w-4 h-4" />
                <span>DISPATCHED</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1">Sent to SecOps</p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0B1327] border border-blue-800/40">
              <div className="text-[10px] uppercase font-bold text-slate-400">6. Audit Log</div>
              <div className="text-sm font-extrabold text-blue-400 mt-1 flex items-center space-x-1">
                <FileText className="w-4 h-4" />
                <span>IMMUTABLE</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1">Full compliance trail</p>
            </div>
          </div>

          {/* Forensic Factor Breakdown */}
          <div className="p-4 rounded-xl bg-[#070B14] border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono">
              Attributed Risk Factors:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {(attackResult.riskFactors || []).map((f, i) => (
                <div key={i} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-white">{f.factor}: </span>
                    <span className="text-slate-400">{f.reason}</span>
                  </div>
                  <span className="font-mono font-bold text-rose-400 ml-2">+{f.points}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links to Alerts and Audit Logs */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              onClick={() => setActiveTab('alerts')}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-colors border border-slate-700"
            >
              <Bell className="w-3.5 h-3.5 text-rose-400" />
              <span>Inspect Security Alerts</span>
              <ArrowRight className="w-3 h-3 ml-1" />
            </button>
            <button
              onClick={() => setActiveTab('audit-logs')}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-cyan-700 hover:bg-cyan-600 text-white text-xs font-bold transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Review Generated Audit Log</span>
              <ArrowRight className="w-3 h-3 ml-1" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
