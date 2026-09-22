import React, { useEffect, useState } from 'react';
import { useGateway } from '../context/GatewayContext';
import { gatewayApi } from '../api/gatewayApi';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  UserCheck,
  CheckCircle,
  XCircle,
  Clock,
  ShieldAlert,
  AlertTriangle,
  RefreshCw,
  Search,
  Filter,
} from 'lucide-react';

export const ApprovalsPage = () => {
  const { showToast, refreshData } = useGateway();
  const [approvals, setApprovals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('PENDING');
  const [actionLoadingId, setActionLoadingId] = useState(null);

  const fetchApprovals = async () => {
    setLoading(true);
    try {
      const data = await gatewayApi.getApprovals(filterStatus);
      setApprovals(data);
    } catch (err) {
      showToast(`Error loading approvals: ${err.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApprovals();
  }, [filterStatus]);

  const handleApprove = async (approvalId) => {
    setActionLoadingId(approvalId);
    try {
      await gatewayApi.approveTicket(approvalId, 'Security Admin', 'Approved via SecOps review console');
      showToast('✓ Request APPROVED: Enterprise dispatch authorized!', 'success');
      await fetchApprovals();
      await refreshData();
    } catch (err) {
      showToast(`Failed to approve: ${err.message}`, 'error');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleReject = async (approvalId) => {
    setActionLoadingId(approvalId);
    try {
      await gatewayApi.rejectTicket(approvalId, 'Security Admin', 'Rejected due to elevated risk parameters');
      showToast('✕ Request REJECTED: Execution halted', 'error');
      await fetchApprovals();
      await refreshData();
    } catch (err) {
      showToast(`Failed to reject: ${err.message}`, 'error');
    } finally {
      setActionLoadingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-purple-950 text-purple-300 font-mono text-[10px] font-bold border border-purple-800">
              HUMAN-IN-THE-LOOP (HITL)
            </span>
            <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center space-x-2">
              <span>Security Approvals Queue</span>
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Supervisory review for high-risk autonomous agent operations (Score 71 - 89)
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center space-x-2">
          {['PENDING', 'APPROVED', 'REJECTED', 'ALL'].map(st => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                filterStatus === st
                  ? 'bg-purple-900 text-purple-200 border border-purple-500 shadow-md shadow-purple-950'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {st}
            </button>
          ))}
          <button
            onClick={fetchApprovals}
            title="Refresh Queue"
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white border border-slate-700"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-purple-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* Approvals Cards Feed */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <RefreshCw className="w-8 h-8 text-purple-400 animate-spin" />
        </div>
      ) : approvals.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-[#0B1326] border border-slate-800 space-y-3">
          <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center mx-auto text-slate-500">
            <UserCheck className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-white">No requests found in this queue</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Autonomous agent requests scoring 71-89 will appear here for manual supervisory sign-off.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {approvals.map(ticket => (
            <div
              key={ticket.approvalId}
              className={`rounded-2xl bg-[#0B1326] border p-6 shadow-xl flex flex-col justify-between transition-all ${
                ticket.status === 'PENDING'
                  ? 'border-purple-600/70 shadow-purple-950/40 bg-purple-950/10'
                  : ticket.status === 'APPROVED'
                  ? 'border-emerald-800/40'
                  : 'border-rose-800/40 opacity-70'
              }`}
            >
              <div>
                {/* Card Top: Agent, Ticket ID, Status */}
                <div className="flex items-start justify-between pb-3 border-b border-slate-800">
                  <div>
                    <span className="text-[10px] font-mono text-purple-400 font-bold uppercase">
                      Ticket #{ticket.approvalId}
                    </span>
                    <h3 className="text-base font-bold text-white font-mono mt-0.5">
                      {ticket.agentName}
                    </h3>
                  </div>

                  <div className="flex items-center space-x-2">
                    <StatusBadge status={ticket.status} size="sm" />
                    <span className="font-mono text-xs font-bold px-2 py-1 rounded-lg bg-purple-950 text-purple-300 border border-purple-800">
                      Risk: {ticket.riskScore}/100
                    </span>
                  </div>
                </div>

                {/* Target & Action Details */}
                <div className="grid grid-cols-2 gap-3 py-3 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500">Requested Action</span>
                    <div className="font-mono font-bold text-cyan-400 text-[11px] truncate">
                      {ticket.action}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500">Target Resource</span>
                    <div className="font-semibold text-white text-[11px] truncate">
                      {ticket.resource}
                    </div>
                  </div>
                </div>

                {/* User Intent Context */}
                {ticket.userIntent && (
                  <div className="p-2.5 rounded-xl bg-[#070B14] border border-slate-800 text-xs mb-3">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Human Task Context:</span>
                    <p className="text-slate-300 mt-0.5 italic">"{ticket.userIntent}"</p>
                  </div>
                )}

                {/* Flagged Reasons */}
                <div className="space-y-1.5 my-3">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Identified Risk Factors:</span>
                  <div className="space-y-1">
                    {(ticket.reasons || []).map((reason, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-[11px] text-slate-300">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                        <span>{reason}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons for Pending Tickets */}
              {ticket.status === 'PENDING' ? (
                <div className="mt-5 pt-4 border-t border-slate-800 flex items-center space-x-3">
                  <button
                    onClick={() => handleReject(ticket.approvalId)}
                    disabled={actionLoadingId === ticket.approvalId}
                    className="flex-1 flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-rose-950/70 hover:bg-rose-900 text-rose-300 hover:text-white font-bold text-xs border border-rose-800/60 transition-all"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>REJECT</span>
                  </button>

                  <button
                    onClick={() => handleApprove(ticket.approvalId)}
                    disabled={actionLoadingId === ticket.approvalId}
                    className="flex-1 flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-950/50 transition-all"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>APPROVE</span>
                  </button>
                </div>
              ) : (
                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Reviewed by: <strong className="text-white">{ticket.reviewedBy || 'Security Admin'}</strong></span>
                  <span>{ticket.reviewedAt ? new Date(ticket.reviewedAt).toLocaleTimeString() : 'Resolved'}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
