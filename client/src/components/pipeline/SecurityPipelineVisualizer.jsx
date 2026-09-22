import React from 'react';
import { motion } from 'framer-motion';
import {
  Fingerprint,
  ShieldAlert,
  Target,
  SlidersHorizontal,
  TrendingUp,
  AlertTriangle,
  UserCheck,
  Zap,
  FileText,
  CheckCircle2,
  XCircle,
  Clock,
  Database,
  Ban,
  Bot,
} from 'lucide-react';

const PIPELINE_NODES = [
  { step: 1, key: 'identity', title: '1. Identity Service', icon: Fingerprint, subtitle: 'Authentication & Tokens' },
  { step: 2, key: 'permission', title: '2. Permission / Policy', icon: ShieldAlert, subtitle: 'Least Privilege & RBAC' },
  { step: 3, key: 'intent', title: '3. Intent Analysis', icon: Target, subtitle: 'User Intent vs Action' },
  { step: 4, key: 'action', title: '4. Action Analysis', icon: SlidersHorizontal, subtitle: 'Sensitivity & Bulk Check' },
  { step: 5, key: 'behavior', title: '5. Behavioral Analysis', icon: TrendingUp, subtitle: 'Frequency & Anomaly' },
  { step: 6, key: 'risk', title: '6. Risk Engine', icon: AlertTriangle, subtitle: 'Multi-Factor Scoring' },
  { step: 7, key: 'approval', title: '7. Human Approval', icon: UserCheck, subtitle: 'High-Risk HITL Review' },
  { step: 8, key: 'execution', title: '8. Action Execution', icon: Zap, subtitle: 'Enterprise Dispatch' },
  { step: 9, key: 'audit', title: '9. Audit & Logging', icon: FileText, subtitle: 'Compliance Trail' },
];

export const SecurityPipelineVisualizer = ({
  steps = [],
  activeStepIndex = -1,
  isRunning = false,
  decision = null,
  riskScore = null,
}) => {
  const getStepData = (stepNumber) => {
    return steps.find(s => s.step === stepNumber) || null;
  };

  return (
    <div className="w-full rounded-2xl bg-[#091022] border border-slate-800/90 p-6 shadow-2xl relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800/80 mb-6">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
            <h3 className="text-base font-bold text-white tracking-wide uppercase font-mono">
              Live Security Pipeline Telemetry
            </h3>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
              11-SERVICE GUARD
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time multi-stage verification between AI Agent and Enterprise Systems
          </p>
        </div>

        {/* Global Pipeline State Badge */}
        {decision && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center space-x-3 px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-700"
          >
            <div className="flex flex-col text-right">
              <span className="text-[10px] uppercase font-bold text-slate-400">Pipeline Verdict</span>
              <span className={`text-sm font-extrabold font-mono ${
                decision === 'ALLOW' ? 'text-emerald-400' : decision === 'PENDING_APPROVAL' ? 'text-purple-400' : 'text-rose-400'
              }`}>
                {decision === 'ALLOW' ? '✓ ALLOWED' : decision === 'PENDING_APPROVAL' ? '⏳ PENDING APPROVAL' : '✕ BLOCKED'}
              </span>
            </div>
            {riskScore !== null && (
              <div className={`px-2.5 py-1 rounded-lg font-mono font-bold text-xs ${
                riskScore <= 30 ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                riskScore <= 70 ? 'bg-amber-950 text-amber-400 border border-amber-800' :
                riskScore <= 89 ? 'bg-purple-950 text-purple-400 border border-purple-800' :
                'bg-rose-950 text-rose-400 border border-rose-800'
              }`}>
                {riskScore}/100
              </div>
            )}
          </motion.div>
        )}
      </div>

      {/* Sequential Pipeline Grid / Path */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 relative">
        {PIPELINE_NODES.map((node, index) => {
          const Icon = node.icon;
          const stepData = getStepData(node.step);
          const isCurrentActive = isRunning && activeStepIndex === index;
          const isEvaluated = stepData !== null;

          let statusTheme = {
            border: 'border-slate-800 bg-[#0B1327]/60 text-slate-400',
            iconColor: 'text-slate-500',
            badgeBg: 'bg-slate-800 text-slate-400',
            label: 'IDLE',
          };

          if (isCurrentActive) {
            statusTheme = {
              border: 'border-cyan-400 bg-cyan-950/40 text-cyan-200 ring-2 ring-cyan-500/30',
              iconColor: 'text-cyan-400 animate-bounce',
              badgeBg: 'bg-cyan-900 text-cyan-300 animate-pulse',
              label: 'ANALYZING...',
            };
          } else if (isEvaluated) {
            if (stepData.status === 'PASSED') {
              statusTheme = {
                border: 'border-emerald-700/60 bg-emerald-950/20 text-emerald-100 shadow-sm shadow-emerald-950',
                iconColor: 'text-emerald-400',
                badgeBg: 'bg-emerald-950/80 text-emerald-400 border border-emerald-700/50',
                label: 'PASSED',
              };
            } else if (stepData.status === 'WARNING') {
              statusTheme = {
                border: 'border-purple-600/60 bg-purple-950/20 text-purple-100 shadow-sm shadow-purple-950',
                iconColor: 'text-purple-400',
                badgeBg: 'bg-purple-950/80 text-purple-300 border border-purple-700/50',
                label: 'FLAGGED',
              };
            } else if (stepData.status === 'FAILED') {
              statusTheme = {
                border: 'border-rose-600/60 bg-rose-950/20 text-rose-100 shadow-sm shadow-rose-950',
                iconColor: 'text-rose-400',
                badgeBg: 'bg-rose-950/80 text-rose-400 border border-rose-700/50',
                label: 'FAILED',
              };
            }
          }

          return (
            <motion.div
              key={node.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`relative rounded-xl border p-4 transition-all duration-300 ${statusTheme.border}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-9 h-9 rounded-lg bg-slate-900/80 border border-slate-700/60 flex items-center justify-center flex-shrink-0 ${statusTheme.iconColor}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white tracking-tight">
                      {node.title}
                    </h4>
                    <p className="text-[10px] text-slate-400">
                      {node.subtitle}
                    </p>
                  </div>
                </div>

                {/* Status Indicator */}
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${statusTheme.badgeBg}`}>
                  {statusTheme.label}
                </span>
              </div>

              {/* Detail Content if evaluated */}
              {isEvaluated && (
                <div className="mt-3 pt-2.5 border-t border-slate-800/70 text-[11px] space-y-1">
                  <div className="text-slate-300 leading-snug line-clamp-2">
                    {stepData.detail || stepData.reason || (stepData.status === 'PASSED' ? 'Verification passed' : 'Evaluation finished')}
                  </div>
                  {stepData.latencyMs !== undefined && (
                    <div className="text-[10px] font-mono text-cyan-400 flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{stepData.latencyMs}ms</span>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Final Routing Output Terminal */}
      <div className="mt-6 pt-5 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Destination: Enterprise Systems */}
        <div className={`p-4 rounded-xl border transition-all ${
          decision === 'ALLOW'
            ? 'bg-emerald-950/30 border-emerald-600/70 shadow-lg shadow-emerald-950/50'
            : 'bg-slate-900/40 border-slate-800/80 opacity-60'
        }`}>
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              decision === 'ALLOW' ? 'bg-emerald-900/70 text-emerald-400 border border-emerald-600' : 'bg-slate-800 text-slate-500'
            }`}>
              <Database className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">Authorized Target</span>
              <h5 className="text-xs font-bold text-white">Enterprise Systems (Databases, APIs)</h5>
              <p className="text-[11px] text-slate-400">
                {decision === 'ALLOW' ? '✓ Dispatched securely via encrypted TLS 1.3 gateway link' : 'Awaiting allowed execution state'}
              </p>
            </div>
          </div>
        </div>

        {/* Destination: Access Denied / Access Blocked */}
        <div className={`p-4 rounded-xl border transition-all ${
          decision === 'BLOCK'
            ? 'bg-rose-950/30 border-rose-600/70 shadow-lg shadow-rose-950/50'
            : decision === 'PENDING_APPROVAL'
            ? 'bg-purple-950/30 border-purple-600/70 shadow-lg shadow-purple-950/50'
            : 'bg-slate-900/40 border-slate-800/80 opacity-60'
        }`}>
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              decision === 'BLOCK' ? 'bg-rose-900/70 text-rose-400 border border-rose-600' :
              decision === 'PENDING_APPROVAL' ? 'bg-purple-900/70 text-purple-400 border border-purple-600' :
              'bg-slate-800 text-slate-500'
            }`}>
              {decision === 'BLOCK' ? <Ban className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
            </div>
            <div>
              <span className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                decision === 'BLOCK' ? 'text-rose-400' : decision === 'PENDING_APPROVAL' ? 'text-purple-400' : 'text-slate-500'
              }`}>
                {decision === 'BLOCK' ? 'Policy Enforcement' : decision === 'PENDING_APPROVAL' ? 'Quarantine Queue' : 'Access Denied Guard'}
              </span>
              <h5 className="text-xs font-bold text-white">
                {decision === 'BLOCK' ? 'Access Denied (With Reason)' : decision === 'PENDING_APPROVAL' ? 'Quarantined for Human Approval' : 'Zero Trust Isolation'}
              </h5>
              <p className="text-[11px] text-slate-400">
                {decision === 'BLOCK' ? '✕ Threat or permission violation prevented downstream call' :
                 decision === 'PENDING_APPROVAL' ? '⏳ Ticket routed to SecOps admin pending review' :
                 'Zero unauthorized traffic permitted'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
