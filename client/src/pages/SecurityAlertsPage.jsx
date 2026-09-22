import React, { useEffect, useState } from 'react';
import { useGateway } from '../context/GatewayContext';
import { gatewayApi } from '../api/gatewayApi';
import {
  Bell,
  AlertOctagon,
  AlertTriangle,
  Info,
  CheckCircle2,
  RefreshCw,
  Power,
  ShieldAlert,
} from 'lucide-react';

export const SecurityAlertsPage = () => {
  const { showToast, setKillSwitchModal, agents } = useGateway();
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterSeverity, setFilterSeverity] = useState('ALL');

  const fetchAlerts = async () => {
    setLoading(true);
    try {
      const data = await gatewayApi.getAlerts(filterSeverity);
      setAlerts(data);
    } catch (err) {
      showToast(`Error fetching alerts: ${err.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
  }, [filterSeverity]);

  const handleAcknowledge = async (alertId) => {
    try {
      await gatewayApi.acknowledgeAlert(alertId);
      showToast('Alert marked as acknowledged', 'info');
      fetchAlerts();
    } catch (err) {
      showToast(`Error: ${err.message}`, 'error');
    }
  };

  const handleKillAgent = (agentId) => {
    const targetAgent = agents.find(a => a.agentId === agentId || a.name === agentId) || agents[0];
    setKillSwitchModal({ open: true, agent: targetAgent });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-rose-950 text-rose-400 font-mono text-[10px] font-bold border border-rose-800">
              INCIDENT RESPONSE
            </span>
            <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center space-x-2">
              <span>Security Threat Alerts</span>
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time feed of unauthorized operations, behavioral anomalies, and high-risk policy violations
          </p>
        </div>

        {/* Severity Filter Tabs */}
        <div className="flex items-center space-x-2">
          {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM'].map(sev => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                filterSeverity === sev
                  ? 'bg-rose-950 text-rose-300 border border-rose-600 shadow-md shadow-rose-950'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {sev}
            </button>
          ))}
          <button
            onClick={fetchAlerts}
            title="Refresh Feed"
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white border border-slate-700"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-rose-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* Alert Feed */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <RefreshCw className="w-8 h-8 text-rose-400 animate-spin" />
        </div>
      ) : alerts.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-[#0B1326] border border-slate-800 space-y-3">
          <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center mx-auto text-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-white">No active threat alerts</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Gateway telemetry indicates zero unacknowledged security anomalies in this bracket.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {alerts.map(alert => {
            const isCritical = alert.severity === 'CRITICAL';
            const isHigh = alert.severity === 'HIGH';
            const isMedium = alert.severity === 'MEDIUM';

            return (
              <div
                key={alert.alertId}
                className={`p-5 rounded-2xl border transition-all ${
                  isCritical
                    ? 'bg-rose-950/20 border-rose-600/70 shadow-lg shadow-rose-950/50'
                    : isHigh
                    ? 'bg-purple-950/20 border-purple-600/60 shadow-lg shadow-purple-950/40'
                    : 'bg-[#0B1326] border-slate-800'
                } ${alert.acknowledged ? 'opacity-60' : ''}`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex items-start space-x-3.5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      isCritical ? 'bg-rose-950 text-rose-400 border border-rose-700' :
                      isHigh ? 'bg-purple-950 text-purple-400 border border-purple-700' :
                      'bg-amber-950 text-amber-400 border border-amber-700'
                    }`}>
                      {isCritical ? <AlertOctagon className="w-5 h-5 animate-pulse" /> :
                       isHigh ? <AlertTriangle className="w-5 h-5" /> :
                       <Info className="w-5 h-5" />}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                          isCritical ? 'bg-rose-950 text-rose-400 border-rose-700' :
                          isHigh ? 'bg-purple-950 text-purple-300 border-purple-700' :
                          'bg-amber-950 text-amber-400 border-amber-700'
                        }`}>
                          {alert.severity}
                        </span>
                        <span className="text-xs font-bold text-white font-mono">{alert.title}</span>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {new Date(alert.timestamp).toLocaleTimeString()}
                        </span>
                      </div>

                      <p className="text-xs text-slate-200 leading-relaxed font-medium">
                        {alert.message}
                      </p>

                      <div className="flex items-center space-x-4 pt-1 text-[11px] text-slate-400 font-mono">
                        <span>Agent: <strong className="text-white">{alert.agentName}</strong></span>
                        {alert.riskScore > 0 && (
                          <span>Risk: <strong className="text-rose-400">{alert.riskScore}/100</strong></span>
                        )}
                        <span>Incident: <strong className="text-cyan-400">{alert.alertId}</strong></span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2.5 self-end md:self-auto flex-shrink-0">
                    {isCritical && !alert.acknowledged && (
                      <button
                        onClick={() => handleKillAgent(alert.agentId)}
                        className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-rose-900/60 hover:bg-rose-800 text-white font-bold text-xs border border-rose-600 transition-colors"
                      >
                        <Power className="w-3.5 h-3.5" />
                        <span>Kill Agent</span>
                      </button>
                    )}

                    {!alert.acknowledged ? (
                      <button
                        onClick={() => handleAcknowledge(alert.alertId)}
                        className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-semibold text-xs border border-slate-700 transition-colors"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Acknowledge</span>
                      </button>
                    ) : (
                      <span className="text-xs font-mono text-slate-500 flex items-center space-x-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-slate-600" />
                        <span>Acknowledged</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
