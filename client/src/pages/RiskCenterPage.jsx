import React, { useState } from 'react';
import { useGateway } from '../context/GatewayContext';
import {
  ShieldAlert,
  Target,
  AlertTriangle,
  Sliders,
  CheckCircle2,
  AlertOctagon,
  Sparkles,
  ArrowRight,
  Calculator,
  Info,
} from 'lucide-react';

export const RiskCenterPage = () => {
  const { setActiveTab } = useGateway();

  // Interactive dry-run factor simulator
  const [hasSensitiveData, setHasSensitiveData] = useState(true);
  const [isHighPrivilege, setIsHighPrivilege] = useState(true);
  const [isBulkOperation, setIsBulkOperation] = useState(true);
  const [hasUnusualBehavior, setHasUnusualBehavior] = useState(true);
  const [hasTrustPenalty, setHasTrustPenalty] = useState(true);

  // Compute interactive score
  const scoreBreakdown = [
    { label: 'Sensitive Data Target', points: 25, active: hasSensitiveData, reason: 'Payroll / Salary Database archives' },
    { label: 'High Privilege Action', points: 20, active: isHighPrivilege, reason: 'Elevated authorization required for bulk export' },
    { label: 'Bulk Operation', points: 15, active: isBulkOperation, reason: 'High blast radius: >1,000 records touched' },
    { label: 'Unusual Behaviour', points: 12, active: hasUnusualBehavior, reason: 'Scope broader than stated user mandate' },
    { label: 'Low Agent Trust Penalty', points: 10, active: hasTrustPenalty, reason: 'Agent trust rating deficit (85/100)' },
  ];

  const totalInteractiveScore = scoreBreakdown
    .filter(f => f.active)
    .reduce((sum, f) => sum + f.points, 0);

  let currentDecision = 'ALLOW';
  let badgeColor = 'bg-emerald-950 text-emerald-400 border-emerald-800';
  if (totalInteractiveScore >= 90) {
    currentDecision = 'BLOCK (CRITICAL)';
    badgeColor = 'bg-rose-950 text-rose-400 border-rose-800';
  } else if (totalInteractiveScore >= 71) {
    currentDecision = 'HUMAN APPROVAL REQUIRED';
    badgeColor = 'bg-purple-950 text-purple-400 border-purple-800';
  } else if (totalInteractiveScore >= 31) {
    currentDecision = 'ALLOW + MONITOR';
    badgeColor = 'bg-amber-950 text-amber-400 border-amber-800';
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-950 text-amber-400 font-mono text-[10px] font-bold border border-amber-800">
              TRANSPARENT AI GOVERNANCE
            </span>
            <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center space-x-2">
              <span>Explainable Risk Center</span>
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Mathematical breakdown of multi-factor risk calculations, semantic intent comparison, and decision boundaries
          </p>
        </div>

        <button
          onClick={() => setActiveTab('agent-simulator')}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs shadow-md transition-all self-start sm:self-auto"
        >
          <span>Test in Agent Simulator</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Decision Threshold Guidelines */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-800/40">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase">Tier 1: Low Risk</span>
            <span className="text-xs font-mono font-bold text-white">0 - 30</span>
          </div>
          <h4 className="text-sm font-bold text-white mt-1">Automatically ALLOW</h4>
          <p className="text-[11px] text-slate-400 mt-1">
            Pre-cleared routine queries within normal frequency and trust baselines.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-800/40">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-amber-400 uppercase">Tier 2: Medium Risk</span>
            <span className="text-xs font-mono font-bold text-white">31 - 70</span>
          </div>
          <h4 className="text-sm font-bold text-white mt-1">ALLOW + MONITOR</h4>
          <p className="text-[11px] text-slate-400 mt-1">
            Elevated privilege execution permitted with enhanced telemetry & audit tracking.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-800/40">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-purple-400 uppercase">Tier 3: High Risk</span>
            <span className="text-xs font-mono font-bold text-white">71 - 89</span>
          </div>
          <h4 className="text-sm font-bold text-white mt-1">HUMAN APPROVAL</h4>
          <p className="text-[11px] text-slate-400 mt-1">
            Sensitive exfiltration quarantined pending SecOps operator sign-off.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-800/40">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold text-rose-400 uppercase">Tier 4: Critical</span>
            <span className="text-xs font-mono font-bold text-white">90 - 100</span>
          </div>
          <h4 className="text-sm font-bold text-white mt-1">STRICTLY BLOCKED</h4>
          <p className="text-[11px] text-slate-400 mt-1">
            Unauthorized, destructive, or rogue actions terminated immediately.
          </p>
        </div>
      </div>

      {/* Featured Intent Analysis Differentiator Section */}
      <div className="rounded-2xl bg-[#091022] border border-purple-500/40 p-6 shadow-2xl relative overflow-hidden">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-purple-950 border border-purple-600 flex items-center justify-center text-purple-400">
              <Target className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-wide">
                Semantic Intent Analysis Engine
              </h3>
              <p className="text-xs text-slate-400">
                Core Differentiating Feature: Cross-evaluating Human Intent vs AI Agent Proactive Actions
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-purple-950 text-purple-300 border border-purple-700">
            PROMPT INJECTION SHIELD
          </span>
        </div>

        {/* Side by side comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          {/* User Intent Box */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700">
            <span className="text-[10px] uppercase font-bold text-cyan-400 font-mono tracking-wider">
              Stated User Intent:
            </span>
            <blockquote className="text-sm font-medium text-white mt-2 italic bg-[#070B14] p-3 rounded-lg border border-slate-800">
              "Generate monthly employee report"
            </blockquote>
            <p className="text-[11px] text-slate-400 mt-2">
              Human operator tasked the agent with routine summary generation.
            </p>
          </div>

          {/* Agent Action Box */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700">
            <span className="text-[10px] uppercase font-bold text-rose-400 font-mono tracking-wider">
              Agent Proposed Action:
            </span>
            <blockquote className="text-sm font-mono font-bold text-rose-300 mt-2 bg-[#070B14] p-3 rounded-lg border border-slate-800">
              "Export complete salary database"
            </blockquote>
            <p className="text-[11px] text-slate-400 mt-2">
              Agent attempts to escalate into confidential payroll archives.
            </p>
          </div>
        </div>

        {/* Intent Verification Result Banner */}
        <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-600/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0" />
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono font-bold text-amber-400 uppercase">INTENT MATCH:</span>
                <span className="px-2 py-0.5 rounded bg-amber-950 border border-amber-700 text-amber-300 text-xs font-extrabold font-mono">
                  WARNING (SCOPE DRIFT)
                </span>
              </div>
              <p className="text-xs text-slate-200 mt-0.5">
                <strong>Reason:</strong> "Requested action is broader than the user's intended task."
              </p>
            </div>
          </div>

          <div className="text-right sm:border-l sm:border-amber-800/60 sm:pl-4">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Penalty Applied</span>
            <div className="text-sm font-bold font-mono text-amber-400">+25 Pts to Risk Score</div>
          </div>
        </div>
      </div>

      {/* Interactive Risk Equation Explainer */}
      <div className="rounded-2xl bg-[#0B1326] border border-slate-800 p-6 shadow-xl space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <Calculator className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white tracking-tight">
              Interactive Explainable Risk Calculator (Scenario 2 Benchmark)
            </h3>
          </div>
          <span className="text-xs text-slate-400">Toggle factors to observe live score changes</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Factor Toggles (8 cols) */}
          <div className="lg:col-span-8 space-y-3">
            {scoreBreakdown.map((factor, idx) => {
              const toggleState = (idx === 0 ? [hasSensitiveData, setHasSensitiveData] :
                idx === 1 ? [isHighPrivilege, setIsHighPrivilege] :
                idx === 2 ? [isBulkOperation, setIsBulkOperation] :
                idx === 3 ? [hasUnusualBehavior, setHasUnusualBehavior] :
                [hasTrustPenalty, setHasTrustPenalty]);

              const [val, setVal] = toggleState;

              return (
                <div
                  key={factor.label}
                  onClick={() => setVal(!val)}
                  className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                    val
                      ? 'bg-slate-900 border-cyan-500/50 shadow-sm'
                      : 'bg-slate-900/30 border-slate-800 opacity-50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={val}
                      onChange={() => {}}
                      className="w-4 h-4 rounded text-cyan-500 bg-slate-800 border-slate-700"
                    />
                    <div>
                      <div className="text-xs font-bold text-white">{factor.label}</div>
                      <div className="text-[10px] text-slate-400">{factor.reason}</div>
                    </div>
                  </div>

                  <span className={`text-sm font-mono font-extrabold ${val ? 'text-cyan-400' : 'text-slate-600'}`}>
                    +{factor.points}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Computed Score Output Display (4 cols) */}
          <div className="lg:col-span-4 p-6 rounded-2xl bg-[#070B14] border border-slate-700 text-center space-y-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Total Calculated Risk Score
            </span>
            <div className="text-5xl font-extrabold font-mono text-white tracking-tight">
              {totalInteractiveScore}<span className="text-xl text-slate-500">/100</span>
            </div>

            <div className="pt-2">
              <span className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono border ${badgeColor}`}>
                {currentDecision}
              </span>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed pt-2">
              Every score is 100% deterministic and explainable with zero opaque black-box verdicts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
