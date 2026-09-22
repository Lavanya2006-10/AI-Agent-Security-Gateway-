import React, { useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Shield,
  Target,
  AlertTriangle,
  Lock,
  Layers,
  Sparkles,
  Bot,
  Database,
  Ban,
  CheckCircle,
  Presentation,
} from 'lucide-react';

const SLIDES = [
  {
    number: 1,
    tag: 'THE ENTERPRISE PROBLEM',
    title: 'The Autonomous Agent Security Blindspot',
    subtitle: 'Why Traditional Security Fails with AI Agents',
    content: (
      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-600/50">
          <h4 className="text-sm font-bold text-rose-300">The Fatal Assumption: Authentication = Authorization</h4>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            Enterprise developers equip autonomous AI Agents (LangChain, CrewAI, AutoGen) with database credentials and API tokens. Once authenticated, traditional firewalls treat all agent actions as authorized.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-xs font-bold text-rose-400">1. Prompt Injections</span>
            <p className="text-[11px] text-slate-400 mt-1">Users or malicious data sources hijack agent logic through indirect injection.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-xs font-bold text-amber-400">2. Goal & Intent Drift</span>
            <p className="text-[11px] text-slate-400 mt-1">Agent asked for a summary executes a bulk exfiltration of payroll or customer archives.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-xs font-bold text-cyan-400">3. Blast Radius Expansion</span>
            <p className="text-[11px] text-slate-400 mt-1">Autonomous tool-calling can trigger table drops, unauthorized payments, or data dumps.</p>
          </div>
        </div>
      </div>
    ),
    speakerNotes: "Explain that existing security perimeters verify WHO the agent is, but not WHAT the agent is actually attempting to do.",
  },
  {
    number: 2,
    tag: 'OUR ARCHITECTURE',
    title: 'AI Agent Security Gateway',
    subtitle: '11-Service Zero-Trust Cyber Defense Layer',
    content: (
      <div className="space-y-4">
        <p className="text-xs text-slate-300 leading-relaxed">
          The Gateway intercepts all agent-to-enterprise communications and applies an 11-stage inspection pipeline before any database or internal API is called:
        </p>
        <div className="grid grid-cols-3 gap-2.5 text-xs font-mono">
          <div className="p-2.5 rounded-lg bg-blue-950/40 border border-blue-600/50 text-blue-300">1. Identity Check</div>
          <div className="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-600/50 text-emerald-300">2. RBAC Policy</div>
          <div className="p-2.5 rounded-lg bg-purple-950/40 border border-purple-600/50 text-purple-300">3. Intent Analysis</div>
          <div className="p-2.5 rounded-lg bg-amber-950/40 border border-amber-600/50 text-amber-300">4. Action Sensitivity</div>
          <div className="p-2.5 rounded-lg bg-cyan-950/40 border border-cyan-600/50 text-cyan-300">5. Behavior Anomaly</div>
          <div className="p-2.5 rounded-lg bg-rose-950/40 border border-rose-600/50 text-rose-300">6. Risk Engine</div>
          <div className="p-2.5 rounded-lg bg-purple-950/40 border border-purple-600/50 text-purple-300">7. Human Approval</div>
          <div className="p-2.5 rounded-lg bg-blue-950/40 border border-blue-600/50 text-blue-300">8. Action Execution</div>
          <div className="p-2.5 rounded-lg bg-teal-950/40 border border-teal-600/50 text-teal-300">9. Audit Trail</div>
        </div>
        <div className="p-3 rounded-xl bg-[#0B1327] border border-cyan-500/40 flex items-center justify-between text-xs">
          <span className="text-slate-300 font-semibold">10. Real-time Alerting</span>
          <span className="text-cyan-400 font-bold">•</span>
          <span className="text-slate-300 font-semibold">11. Instant Emergency Kill-Switch</span>
        </div>
      </div>
    ),
    speakerNotes: "Highlight that this directly implements the complete 11-service blueprint shown in the system architecture diagram.",
  },
  {
    number: 3,
    tag: 'THE KILLER DIFFERENTIATOR',
    title: 'Semantic Intent Analysis',
    subtitle: 'Catching Scope Escalation and Prompt Hijacking',
    content: (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-700">
            <span className="text-[10px] font-mono uppercase font-bold text-cyan-400">Human User Prompt</span>
            <p className="text-xs text-white italic mt-1 font-semibold">"Generate monthly employee report"</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-700">
            <span className="text-[10px] font-mono uppercase font-bold text-rose-400">Agent Proposed Action</span>
            <p className="text-xs text-rose-300 font-mono font-bold mt-1">"EXPORT_SALARY (Payroll DB)"</p>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-600 text-xs text-slate-200">
          <strong className="text-amber-400 font-mono">INTENT MATCH: WARNING (SCOPE ESCALATION)</strong>
          <p className="mt-1">
            "Requested action is broader than the user's intended task." The Gateway penalizes the risk score by +25 and routes it for Human Approval.
          </p>
        </div>
      </div>
    ),
    speakerNotes: "Show how our Gateway prevents AI agents from executing broader or malicious actions than what the user actually mandated.",
  },
  {
    number: 4,
    tag: 'EXPLAINABLE RISK ENGINE',
    title: 'Transparent Multi-Factor Scoring',
    subtitle: 'No Black-Box Decisions: Auditable Math Formula',
    content: (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex justify-between">
            <span>Sensitive Data Target</span>
            <span className="text-cyan-400 font-bold">+25 pts</span>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex justify-between">
            <span>High Privilege Action</span>
            <span className="text-cyan-400 font-bold">+20 pts</span>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex justify-between">
            <span>Bulk Operation Radius</span>
            <span className="text-cyan-400 font-bold">+15 pts</span>
          </div>
          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex justify-between">
            <span>Unusual Behaviour / Intent</span>
            <span className="text-cyan-400 font-bold">+12 pts</span>
          </div>
        </div>
        <div className="p-3 rounded-xl bg-purple-950/30 border border-purple-600 flex items-center justify-between text-xs">
          <span className="font-bold text-purple-300">Total Score: 82 / 100</span>
          <span className="font-mono font-bold px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
            HUMAN APPROVAL REQUIRED (71 - 89)
          </span>
        </div>
      </div>
    ),
    speakerNotes: "Point out that jury members can see the exact points breakdown for Scenario 2 benchmark totaling 82 points.",
  },
  {
    number: 5,
    tag: 'DEFENSE-IN-DEPTH',
    title: 'Emergency Kill Switch & Audit Trail',
    subtitle: 'Full Compliance, Containment, and Incident Response',
    content: (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-600/60">
            <h4 className="text-xs font-bold text-rose-400 uppercase font-mono">Emergency Kill Switch</h4>
            <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
              Instantly sets agent status to DISABLED. Subsequent requests are rejected with 403 Forbidden without touching internal APIs.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-teal-950/30 border border-teal-600/60">
            <h4 className="text-xs font-bold text-teal-400 uppercase font-mono">SOC2 & ISO 27001 Audit Logs</h4>
            <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
              Every single request, parameter, decision, and IP address is captured in an immutable audit trail with 1-click CSV export.
            </p>
          </div>
        </div>
        <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-600 text-center text-xs font-bold text-emerald-300">
          ✓ 100% Functional Full-Stack Prototype • Ready for Enterprise Adoption
        </div>
      </div>
    ),
    speakerNotes: "End with the vision: AgentGuard establishes the foundational security operating layer for autonomous AI enterprise adoption.",
  },
];

export const PitchDeckModal = ({ open, onClose }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  if (!open) return null;

  const slide = SLIDES[currentSlide];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl bg-[#091022] border border-cyan-500/50 rounded-2xl shadow-2xl shadow-cyan-950/80 p-6 md:p-8 flex flex-col justify-between min-h-[540px]">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-600 to-purple-600 flex items-center justify-center text-white font-bold text-xs">
              <Presentation className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase text-cyan-400 tracking-wider">
                {slide.tag} • SLIDE {slide.number} OF {SLIDES.length}
              </span>
              <h2 className="text-lg font-extrabold text-white tracking-tight">
                {slide.title}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Slide Body */}
        <div className="py-6 flex-1 flex flex-col justify-center">
          <h3 className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-4">
            {slide.subtitle}
          </h3>
          {slide.content}
        </div>

        {/* Speaker Notes Callout */}
        <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-slate-300 flex items-center space-x-2 mb-4">
          <span className="text-cyan-400 font-mono font-bold uppercase flex-shrink-0">Speaker Tip:</span>
          <span>{slide.speakerNotes}</span>
        </div>

        {/* Footer Navigation */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <button
            onClick={() => setCurrentSlide(Math.max(currentSlide - 1, 0))}
            disabled={currentSlide === 0}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors disabled:opacity-30"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          {/* Dots */}
          <div className="flex items-center space-x-2">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === currentSlide ? 'w-6 bg-cyan-400' : 'bg-slate-700 hover:bg-slate-600'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentSlide(Math.min(currentSlide + 1, SLIDES.length - 1))}
            disabled={currentSlide === SLIDES.length - 1}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 text-white text-xs font-bold transition-all disabled:opacity-30"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
