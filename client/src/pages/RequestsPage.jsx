import React, { useEffect, useState } from 'react';
import { useGateway } from '../context/GatewayContext';
import { gatewayApi } from '../api/gatewayApi';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  Activity,
  Search,
  Filter,
  RefreshCw,
  Eye,
  X,
  Clock,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export const RequestsPage = () => {
  const { agents, showToast } = useGateway();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [selectedAgent, setSelectedAgent] = useState('');
  const [selectedDecision, setSelectedDecision] = useState('ALL');
  const [selectedReq, setSelectedReq] = useState(null);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const data = await gatewayApi.getRequests({
        page,
        limit: 15,
        agentId: selectedAgent,
        decision: selectedDecision,
      });
      setRequests(data.requests || []);
      setTotal(data.total || 0);
    } catch (err) {
      showToast(`Error fetching requests: ${err.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, [page, selectedAgent, selectedDecision]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center space-x-2">
            <span>Gateway Request Stream</span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
              LIVE TRAIL
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-time telemetry of incoming autonomous agent requests dispatched across the security pipeline
          </p>
        </div>

        <button
          onClick={fetchRequests}
          title="Refresh Feed"
          className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white border border-slate-700 self-start sm:self-auto"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-cyan-400' : ''}`} />
        </button>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-xl bg-[#0B1326] border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400 font-semibold">Filter Agent:</span>
          <select
            value={selectedAgent}
            onChange={(e) => { setSelectedAgent(e.target.value); setPage(1); }}
            className="px-3 py-1.5 rounded-lg bg-[#070B14] border border-slate-700 text-xs text-white font-mono focus:outline-none focus:border-cyan-500"
          >
            <option value="">All AI Agents</option>
            {agents.map(a => (
              <option key={a.agentId} value={a.agentId}>{a.name}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400 font-semibold">Decision:</span>
          {['ALL', 'ALLOW', 'PENDING_APPROVAL', 'BLOCK'].map(dec => (
            <button
              key={dec}
              onClick={() => { setSelectedDecision(dec); setPage(1); }}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                selectedDecision === dec
                  ? 'bg-cyan-950 text-cyan-400 border border-cyan-700 shadow-sm'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {dec}
            </button>
          ))}
        </div>
      </div>

      {/* Request Table */}
      <div className="rounded-2xl bg-[#0B1326] border border-slate-800 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/60 text-[10px] uppercase font-mono font-bold text-slate-400 tracking-wider">
                <th className="py-3.5 px-4">Request ID</th>
                <th className="py-3.5 px-4">Agent</th>
                <th className="py-3.5 px-4">Action</th>
                <th className="py-3.5 px-4">Target Resource</th>
                <th className="py-3.5 px-4 text-center">Risk Score</th>
                <th className="py-3.5 px-4">Verdict</th>
                <th className="py-3.5 px-4">Timestamp</th>
                <th className="py-3.5 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-xs font-medium">
              {loading ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    <RefreshCw className="w-6 h-6 animate-spin mx-auto text-cyan-400 mb-2" />
                    Fetching request transactions...
                  </td>
                </tr>
              ) : requests.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    No requests found matching criteria.
                  </td>
                </tr>
              ) : (
                requests.map(req => (
                  <tr key={req.requestId} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4 font-mono text-[11px] text-slate-400">
                      {req.requestId}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-white">
                      {req.agentName}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-cyan-400 text-[11px]">
                      {req.action}
                    </td>
                    <td className="py-3 px-4 text-slate-300">
                      {req.resource}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`font-mono font-bold text-xs ${
                        req.riskScore <= 30 ? 'text-emerald-400' :
                        req.riskScore <= 70 ? 'text-amber-400' :
                        req.riskScore <= 89 ? 'text-purple-400' : 'text-rose-400'
                      }`}>
                        {req.riskScore}/100
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={req.decision} size="xs" />
                    </td>
                    <td className="py-3 px-4 text-slate-400 font-mono text-[11px]">
                      {new Date(req.executedAt).toLocaleTimeString()}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setSelectedReq(req)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition-colors"
                        title="View Full Telemetry"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="py-3 px-4 border-t border-slate-800 bg-slate-900/40 flex items-center justify-between text-xs text-slate-400">
          <span>Showing {requests.length} of {total} total requests</span>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setPage(Math.max(page - 1, 1))}
              disabled={page <= 1}
              className="p-1.5 rounded-lg border border-slate-800 disabled:opacity-40 hover:bg-slate-800 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono px-2 font-bold text-white">Page {page}</span>
            <button
              onClick={() => setPage(page + 1)}
              disabled={requests.length < 15}
              className="p-1.5 rounded-lg border border-slate-800 disabled:opacity-40 hover:bg-slate-800 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Details Modal */}
      {selectedReq && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl bg-[#0D1527] border border-cyan-500/50 rounded-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedReq(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-2 mb-4">
              <Activity className="w-5 h-5 text-cyan-400" />
              <h3 className="text-base font-bold text-white font-mono">
                Request Diagnostic: {selectedReq.requestId}
              </h3>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Agent:</span>
                  <div className="text-white font-mono font-bold mt-0.5">{selectedReq.agentName}</div>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Verdict:</span>
                  <div className="mt-0.5"><StatusBadge status={selectedReq.decision} size="xs" /></div>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Action:</span>
                  <div className="font-mono text-cyan-400 font-bold mt-0.5">{selectedReq.action}</div>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Target:</span>
                  <div className="text-white mt-0.5">{selectedReq.resource}</div>
                </div>
              </div>

              {selectedReq.context && (
                <div className="p-3 rounded-xl bg-[#070B14] border border-slate-800">
                  <span className="text-[10px] uppercase font-bold text-purple-400 font-mono">Human Task Context:</span>
                  <p className="text-slate-300 mt-1 italic">"{selectedReq.context}"</p>
                </div>
              )}

              {/* Pipeline Steps in Modal */}
              {selectedReq.pipelineSteps && selectedReq.pipelineSteps.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Pipeline Verification Stages:</span>
                  <div className="space-y-1.5">
                    {selectedReq.pipelineSteps.map((st, i) => (
                      <div key={i} className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 flex items-center justify-between text-[11px]">
                        <span className="font-bold text-white">{st.name}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-slate-400">{st.detail || st.reason || 'Verified'}</span>
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                            st.status === 'PASSED' ? 'text-emerald-400' :
                            st.status === 'WARNING' ? 'text-purple-300' : 'text-rose-400'
                          }`}>
                            {st.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 pt-3 border-t border-slate-800 text-right">
              <button
                onClick={() => setSelectedReq(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs"
              >
                Close Diagnostic
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
