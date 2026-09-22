import React, { useEffect, useState } from 'react';
import { useGateway } from '../context/GatewayContext';
import { gatewayApi } from '../api/gatewayApi';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  FileText,
  Search,
  Filter,
  Download,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Eye,
  X,
} from 'lucide-react';

export const AuditLogsPage = () => {
  const { agents, showToast } = useGateway();
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [selectedAgent, setSelectedAgent] = useState('ALL');
  const [selectedDecision, setSelectedDecision] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLog, setSelectedLog] = useState(null);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const data = await gatewayApi.getAuditLogs({
        page,
        limit: 15,
        agent: selectedAgent,
        decision: selectedDecision,
        search: searchQuery,
      });
      setLogs(data.logs || []);
      setTotal(data.total || 0);
    } catch (err) {
      showToast(`Error fetching audit logs: ${err.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [page, selectedAgent, selectedDecision]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchLogs();
  };

  const handleExportCSV = () => {
    if (logs.length === 0) return;
    const headers = ['Timestamp', 'Agent', 'Action', 'Resource', 'Risk Score', 'Decision', 'Reason', 'IP Address'];
    const rows = logs.map(l => [
      new Date(l.timestamp).toISOString(),
      `"${l.agentName}"`,
      `"${l.action}"`,
      `"${l.resource}"`,
      l.riskScore,
      `"${l.decision}"`,
      `"${(l.reason || '').replace(/"/g, '""')}"`,
      `"${l.ipAddress || '192.168.1.104'}"`,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `agent_security_gateway_audit_logs_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Audit log CSV exported successfully', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono text-[10px] font-bold border border-slate-700">
              TAMPER-EVIDENT TRAIL
            </span>
            <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center space-x-2">
              <span>Security Audit Logs</span>
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Complete compliance and forensics log of every autonomous agent action, risk evaluation, and gateway decision
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleExportCSV}
            className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={fetchLogs}
            title="Refresh Logs"
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white border border-slate-700"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-cyan-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-xl bg-[#0B1326] border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search action or resource..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#070B14] border border-slate-700 text-xs text-white focus:outline-none focus:border-cyan-500"
          />
        </form>

        {/* Filter Dropdowns */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Agent Filter */}
          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-400 font-semibold">Agent:</span>
            <select
              value={selectedAgent}
              onChange={(e) => { setSelectedAgent(e.target.value); setPage(1); }}
              className="px-3 py-1.5 rounded-lg bg-[#070B14] border border-slate-700 text-xs text-white font-mono focus:outline-none focus:border-cyan-500"
            >
              <option value="ALL">All Agents</option>
              {agents.map(a => (
                <option key={a.agentId} value={a.name}>{a.name}</option>
              ))}
            </select>
          </div>

          {/* Decision Filter */}
          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-400 font-semibold">Decision:</span>
            <select
              value={selectedDecision}
              onChange={(e) => { setSelectedDecision(e.target.value); setPage(1); }}
              className="px-3 py-1.5 rounded-lg bg-[#070B14] border border-slate-700 text-xs text-white font-mono focus:outline-none focus:border-cyan-500"
            >
              <option value="ALL">All Decisions</option>
              <option value="ALLOW">ALLOW</option>
              <option value="PENDING_APPROVAL">PENDING APPROVAL</option>
              <option value="BLOCK">BLOCK</option>
            </select>
          </div>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="rounded-2xl bg-[#0B1326] border border-slate-800 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/60 text-[10px] uppercase font-mono font-bold text-slate-400 tracking-wider">
                <th className="py-3.5 px-4">Timestamp</th>
                <th className="py-3.5 px-4">Agent</th>
                <th className="py-3.5 px-4">Action</th>
                <th className="py-3.5 px-4">Resource</th>
                <th className="py-3.5 px-4 text-center">Risk Score</th>
                <th className="py-3.5 px-4">Decision</th>
                <th className="py-3.5 px-4">Reason</th>
                <th className="py-3.5 px-4">IP Address</th>
                <th className="py-3.5 px-4 text-right">Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-xs font-medium">
              {loading ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-slate-400">
                    <RefreshCw className="w-6 h-6 animate-spin mx-auto text-cyan-400 mb-2" />
                    Loading audit trail...
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-slate-400">
                    No matching audit log entries found.
                  </td>
                </tr>
              ) : (
                logs.map(log => {
                  const date = new Date(log.timestamp);
                  const timeFormatted = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                  return (
                    <tr key={log.logId} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3 px-4 font-mono text-[11px] text-slate-300 whitespace-nowrap">
                        {timeFormatted}
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-white whitespace-nowrap">
                        {log.agentName}
                      </td>
                      <td className="py-3 px-4 font-mono font-bold text-cyan-400 whitespace-nowrap text-[11px]">
                        {log.action}
                      </td>
                      <td className="py-3 px-4 text-slate-300 truncate max-w-[140px]">
                        {log.resource}
                      </td>
                      <td className="py-3 px-4 text-center whitespace-nowrap">
                        <span className={`font-mono font-bold text-xs ${
                          log.riskScore <= 30 ? 'text-emerald-400' :
                          log.riskScore <= 70 ? 'text-amber-400' :
                          log.riskScore <= 89 ? 'text-purple-400' : 'text-rose-400'
                        }`}>
                          {log.riskScore}/100
                        </span>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <StatusBadge status={log.decision} size="xs" />
                      </td>
                      <td className="py-3 px-4 text-slate-400 truncate max-w-[200px]" title={log.reason}>
                        {log.reason}
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-slate-400 whitespace-nowrap">
                        {log.ipAddress || '192.168.1.104'}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <button
                          onClick={() => setSelectedLog(log)}
                          className="p-1 rounded-md text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition-colors"
                          title="Inspect Payload"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="py-3 px-4 border-t border-slate-800 bg-slate-900/40 flex items-center justify-between text-xs text-slate-400">
          <span>Showing {logs.length} of {total} total recorded logs</span>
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
              disabled={logs.length < 15}
              className="p-1.5 rounded-lg border border-slate-800 disabled:opacity-40 hover:bg-slate-800 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Inspect Log Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-xl bg-[#0D1527] border border-cyan-500/50 rounded-2xl p-6 shadow-2xl">
            <button
              onClick={() => setSelectedLog(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-2 mb-4">
              <FileText className="w-5 h-5 text-cyan-400" />
              <h3 className="text-base font-bold text-white font-mono">
                Log Inspection: {selectedLog.logId}
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Agent Name:</span>
                  <div className="font-mono font-bold text-white">{selectedLog.agentName}</div>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Timestamp:</span>
                  <div className="text-slate-300 font-mono">{new Date(selectedLog.timestamp).toISOString()}</div>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Action:</span>
                  <div className="font-mono text-cyan-400 font-bold">{selectedLog.action}</div>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Resource:</span>
                  <div className="text-white truncate">{selectedLog.resource}</div>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Risk Score:</span>
                  <div className="font-mono font-bold text-amber-400">{selectedLog.riskScore} / 100</div>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Decision:</span>
                  <div><StatusBadge status={selectedLog.decision} size="xs" /></div>
                </div>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold">Gateway Reason:</span>
                <p className="p-3 rounded-xl bg-[#070B14] border border-slate-800 text-slate-300 mt-1">
                  {selectedLog.reason}
                </p>
              </div>

              {selectedLog.payload && Object.keys(selectedLog.payload).length > 0 && (
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold">Audit Telemetry Payload:</span>
                  <pre className="p-3 rounded-xl bg-[#070B14] border border-slate-800 text-cyan-300 font-mono text-[11px] overflow-x-auto max-h-40 mt-1">
                    {JSON.stringify(selectedLog.payload, null, 2)}
                  </pre>
                </div>
              )}
            </div>

            <div className="mt-5 pt-3 border-t border-slate-800 text-right">
              <button
                onClick={() => setSelectedLog(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
