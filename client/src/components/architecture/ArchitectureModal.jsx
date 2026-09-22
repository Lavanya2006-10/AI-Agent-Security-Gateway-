import React from 'react';
import { useGateway } from '../../context/GatewayContext';
import {
  X,
  Fingerprint,
  ShieldCheck,
  Target,
  Settings,
  Activity,
  AlertTriangle,
  UserCheck,
  Zap,
  FileText,
  Bell,
  Power,
  Database,
  Ban,
  ArrowRight,
  Bot,
  User,
} from 'lucide-react';

export const ArchitectureModal = () => {
  const { architectureModalOpen, setArchitectureModalOpen } = useGateway();

  if (!architectureModalOpen) return null;

  const services = [
    {
      num: 1,
      name: 'Identity Service',
      color: 'border-blue-500 text-blue-400 bg-blue-950/40',
      icon: Fingerprint,
      bullets: ['Agent registration', 'Authentication', 'Token management (API keys & JWT)'],
    },
    {
      num: 2,
      name: 'Permission / Policy Service',
      color: 'border-emerald-500 text-emerald-400 bg-emerald-950/40',
      icon: ShieldCheck,
      bullets: ['Least privilege enforcement', 'Access control policies', 'Role management (RBAC)'],
    },
    {
      num: 3,
      name: 'Intent Analysis Service',
      color: 'border-purple-500 text-purple-400 bg-purple-950/40',
      icon: Target,
      bullets: ['Compare user intent vs agent action', 'Detect intent mismatch & scope drift', 'Prompt injection defense'],
    },
    {
      num: 4,
      name: 'Action Analysis Service',
      color: 'border-amber-500 text-amber-400 bg-amber-950/40',
      icon: Settings,
      bullets: ['What action?', 'Which resource?', 'How sensitive? (Bulk exfiltration detection)'],
    },
    {
      num: 5,
      name: 'Behavioral Analysis Service',
      color: 'border-cyan-500 text-cyan-400 bg-cyan-950/40',
      icon: Activity,
      bullets: ['Track normal baseline behavior', 'Detect burst rate anomalies', 'Behavior deviation scoring'],
    },
    {
      num: 6,
      name: 'Risk Engine',
      color: 'border-rose-500 text-rose-400 bg-rose-950/40',
      icon: AlertTriangle,
      bullets: ['Combine all 7 telemetry factors', 'Calculate explainable risk score (0-100)', 'Enforce multi-tier decision logic'],
    },
    {
      num: 7,
      name: 'Human Approval Service',
      color: 'border-purple-400 text-purple-300 bg-purple-950/40',
      icon: UserCheck,
      bullets: ['HITL for high-risk actions (71-89)', 'SecOps admin review queue', 'Approve / Reject decision workflows'],
    },
    {
      num: 8,
      name: 'Action Execution Service',
      color: 'border-blue-400 text-blue-300 bg-blue-950/40',
      icon: Zap,
      bullets: ['Call Enterprise APIs & Tools', 'Enforce runtime isolation policies', 'Execute only if safe / approved'],
    },
    {
      num: 9,
      name: 'Audit & Logging Service',
      color: 'border-pink-500 text-pink-400 bg-pink-950/40',
      icon: FileText,
      bullets: ['Immutable audit records for all requests', 'Full end-to-end traceability', 'Compliance support (SOC2 / ISO 27001)'],
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-6xl bg-[#091022] border border-cyan-500/40 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-cyan-950/70 my-8">
        {/* Close Button */}
        <button
          onClick={() => setArchitectureModalOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950 border border-cyan-700/60 text-cyan-400 text-xs font-mono font-bold mb-2">
            <span>REFERENCE ARCHITECTURE BLUEPRINT</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide">
            AI AGENT SECURITY GATEWAY
          </h2>
          <p className="text-sm font-semibold text-slate-400 tracking-wider">
            Secure • Monitor • Control • Trust
          </p>
        </div>

        {/* Top Entities: User & AI Agent -> Gateway */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="p-4 rounded-xl bg-blue-950/30 border border-blue-600/50 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-blue-900/60 text-blue-400 flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase">User</h4>
              <p className="text-[11px] text-slate-400">Provides Intent & Task Context</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-600/50 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-cyan-900/60 text-cyan-400 flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase">AI Agent</h4>
              <p className="text-[11px] text-slate-400">Proposes Tool & Data Actions</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-600/50 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-900/60 text-emerald-400 flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase">Enterprise Systems</h4>
              <p className="text-[11px] text-emerald-300">Databases, Internal APIs (Allowed)</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-600/50 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-rose-900/60 text-rose-400 flex items-center justify-center">
              <Ban className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase">Access Denied</h4>
              <p className="text-[11px] text-rose-300">Blocked / Zero Trust Isolated</p>
            </div>
          </div>
        </div>

        {/* Main Gateway 3x3 Microservices Matrix */}
        <div className="border border-slate-700/80 rounded-2xl p-5 bg-[#070D1C]/90 mb-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              <h3 className="text-sm font-bold text-white tracking-wide uppercase font-mono">
                Security Gateway Microservices (1 - 9)
              </h3>
            </div>
            <span className="text-xs font-mono text-cyan-400 font-semibold">100% Implemented & Functional</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {services.map(svc => {
              const Icon = svc.icon;
              return (
                <div key={svc.num} className={`p-4 rounded-xl border ${svc.color}`}>
                  <div className="flex items-center space-x-2.5 mb-2.5">
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <h4 className="text-xs font-bold text-white">
                      {svc.num}. {svc.name}
                    </h4>
                  </div>
                  <ul className="space-y-1.5 text-[11px] text-slate-300">
                    {svc.bullets.map((b, i) => (
                      <li key={i} className="flex items-start space-x-1.5">
                        <span className="text-slate-500">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Sub-Services 10 & 11 */}
          <div className="mt-4 pt-4 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3.5 rounded-xl border border-rose-500/50 bg-rose-950/20 flex items-center space-x-3">
              <Bell className="w-5 h-5 text-rose-400 flex-shrink-0" />
              <div>
                <h5 className="text-xs font-bold text-white">10. Alert Service</h5>
                <p className="text-[11px] text-slate-300">Real-time threat notification, anomaly detection, incident dispatch</p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl border border-red-600 bg-red-950/30 flex items-center space-x-3">
              <Power className="w-5 h-5 text-red-400 flex-shrink-0" />
              <div>
                <h5 className="text-xs font-bold text-white">11. Kill-Switch Service</h5>
                <p className="text-[11px] text-slate-300">Instant emergency stop, credential invalidation, active agent freezing</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-between text-xs text-slate-400 pt-2">
          <span>AI Agent Cyber Security Gateway Hackathon Project</span>
          <button
            onClick={() => setArchitectureModalOpen(false)}
            className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition-colors"
          >
            Close Blueprint
          </button>
        </div>
      </div>
    </div>
  );
};
