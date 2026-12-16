import React, { useEffect, useState } from 'react';
import { useGateway } from '../context/GatewayContext';
import { gatewayApi } from '../api/gatewayApi';
import {
  Settings,
  ShieldCheck,
  Sliders,
  Database,
  Lock,
  Save,
  CheckCircle2,
  Server,
  Layers,
  Bell,
  Send,
  Radio,
} from 'lucide-react';

export const SettingsPage = () => {
  const { showToast, setArchitectureModalOpen } = useGateway();

  const [lowMax, setLowMax] = useState(30);
  const [medMax, setMedMax] = useState(70);
  const [highMax, setHighMax] = useState(89);
  const [rateLimit, setRateLimit] = useState(60);
  const [strictZeroTrust, setStrictZeroTrust] = useState(true);
  const [auditRetentionDays, setAuditRetentionDays] = useState(365);
  const [webhookUrl, setWebhookUrl] = useState('');
  const [testingWebhook, setTestingWebhook] = useState(false);
  const [notifyOnCritical, setNotifyOnCritical] = useState(true);
  const [notifyOnApproval, setNotifyOnApproval] = useState(true);
  const [webhookPreview, setWebhookPreview] = useState(null);

  useEffect(() => {
    gatewayApi.getSettings().then(cfg => {
      if (cfg) {
        if (cfg.lowMax !== undefined) setLowMax(cfg.lowMax);
        if (cfg.medMax !== undefined) setMedMax(cfg.medMax);
        if (cfg.highMax !== undefined) setHighMax(cfg.highMax);
        if (cfg.rateLimit !== undefined) setRateLimit(cfg.rateLimit);
        if (cfg.strictZeroTrust !== undefined) setStrictZeroTrust(cfg.strictZeroTrust);
        if (cfg.webhookUrl !== undefined) setWebhookUrl(cfg.webhookUrl);
        if (cfg.notifyOnCritical !== undefined) setNotifyOnCritical(cfg.notifyOnCritical);
        if (cfg.notifyOnApproval !== undefined) setNotifyOnApproval(cfg.notifyOnApproval);
      }
    }).catch(() => {});
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await gatewayApi.updateSettings({
        lowMax,
        medMax,
        highMax,
        rateLimit,
        strictZeroTrust,
        auditRetentionDays,
        webhookUrl,
        notifyOnCritical,
        notifyOnApproval,
      });
      showToast('Gateway security policies and webhook settings saved successfully', 'success');
    } catch (err) {
      showToast(`Error saving settings: ${err.message}`, 'error');
    }
  };

  const mockWebhookUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/api/settings/mock-webhook`
      : 'http://localhost:5000/api/settings/mock-webhook';

  const handleTestWebhook = async () => {
    const target = webhookUrl.trim() || mockWebhookUrl;
    setTestingWebhook(true);
    try {
      const res = await gatewayApi.testWebhook(target);
      if (res.payload) {
        setWebhookPreview(res.payload);
      } else {
        setWebhookPreview({
          content: '🛡️ **AI Agent Security Gateway** - Live Webhook Integration Verified!',
          embeds: [{
            title: '✅ Gateway Notification Test',
            description: 'Your real-time incident and approval alerts are now actively routed to this channel.',
            color: 431180,
            fields: [
              { name: 'Gateway Status', value: '● PROTECTED', inline: true },
              { name: 'Active AI Agents', value: '12 Monitored', inline: true },
              { name: 'Protocol', value: 'TLS 1.3 Zero-Trust', inline: true },
            ],
            footer: { text: 'AgentGuard Security Control Plane' },
            timestamp: new Date().toISOString(),
          }]
        });
      }
      showToast(res.message || 'Webhook test notification dispatched!', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setTestingWebhook(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center space-x-2">
            <span>Gateway Policies & Settings</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Global risk score brackets, rate limits, enterprise proxy endpoints, and live incident webhook routing
          </p>
        </div>

        <button
          onClick={() => setArchitectureModalOpen(true)}
          className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-purple-950 hover:bg-purple-900 text-purple-300 text-xs font-bold border border-purple-800 transition-colors self-start sm:self-auto"
        >
          <Layers className="w-4 h-4 text-purple-400" />
          <span>View 11-Service Blueprint</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Risk Thresholds & Decision Logic (7 cols) */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0B1326] border border-slate-800 p-6 shadow-xl space-y-6">
          <div className="flex items-center space-x-2 pb-4 border-b border-slate-800">
            <Sliders className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white tracking-tight">
              Risk Engine Decision Thresholds
            </h3>
          </div>

          <div className="space-y-5">
            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="font-semibold text-emerald-400 uppercase font-mono">
                  Tier 1: Automatically ALLOW Ceiling
                </span>
                <span className="font-mono font-bold text-white">0 - {lowMax}</span>
              </div>
              <input
                type="range"
                min="10"
                max="45"
                value={lowMax}
                onChange={(e) => setLowMax(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-400">Scores below this limit bypass human approval automatically</span>
            </div>

            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="font-semibold text-amber-400 uppercase font-mono">
                  Tier 2: ALLOW + MONITOR Ceiling
                </span>
                <span className="font-mono font-bold text-white">{lowMax + 1} - {medMax}</span>
              </div>
              <input
                type="range"
                min="50"
                max="80"
                value={medMax}
                onChange={(e) => setMedMax(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-400">Actions permitted with elevated audit sampling</span>
            </div>

            <div>
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="font-semibold text-purple-400 uppercase font-mono">
                  Tier 3: HUMAN APPROVAL Ceiling
                </span>
                <span className="font-mono font-bold text-white">{medMax + 1} - {highMax}</span>
              </div>
              <input
                type="range"
                min="75"
                max="95"
                value={highMax}
                onChange={(e) => setHighMax(Number(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-400">High-risk actions quarantined to SecOps administrator queue</span>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/30 border border-rose-800/40 text-xs">
              <span className="font-mono font-bold text-rose-400 uppercase">
                Tier 4: CRITICAL BLOCK ({highMax + 1} - 100)
              </span>
              <p className="text-[11px] text-slate-300 mt-1">
                Any action scoring above {highMax} or violating granted permissions is strictly BLOCKED at the gateway.
              </p>
            </div>
          </div>

          {/* Webhook Notifications Card */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <div className="flex items-center space-x-2">
              <Bell className="w-4 h-4 text-cyan-400" />
              <h4 className="text-sm font-bold text-white">
                Live Incident Webhooks (Discord / Slack)
              </h4>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[10px] uppercase font-bold text-slate-400">
                  Webhook URL (Discord Channel / Slack Incoming Webhook)
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setWebhookUrl(mockWebhookUrl);
                    showToast('Loaded Virtual SOC Webhook (Safe for Offline / Public Demo)', 'info');
                  }}
                  className="text-[10px] text-cyan-400 hover:text-cyan-300 underline font-semibold"
                >
                  ⚡ Auto-Fill Local Virtual SOC (Offline/Campus Safe)
                </button>
              </div>
              <div className="flex space-x-2">
                <input
                  type="url"
                  value={webhookUrl}
                  onChange={(e) => setWebhookUrl(e.target.value)}
                  placeholder={`https://discord.com/api/webhooks/... or ${mockWebhookUrl}`}
                  className="flex-1 px-3 py-2 rounded-xl bg-[#070B14] border border-slate-700 text-xs text-white font-mono focus:outline-none focus:border-cyan-500"
                />
                <button
                  type="button"
                  onClick={handleTestWebhook}
                  disabled={testingWebhook}
                  className="px-3.5 py-2 rounded-xl bg-cyan-950 hover:bg-cyan-900 text-cyan-300 text-xs font-bold border border-cyan-700/60 transition-colors flex items-center space-x-1.5 flex-shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{testingWebhook ? 'Testing...' : 'Test Ping'}</span>
                </button>
              </div>
              <span className="text-[10px] text-slate-500 mt-1 block">
                Dispatches real-time incident cards directly to your phone/channel on critical events
              </span>

              {/* Live Webhook Embed Preview Card (Discord/Slack Theme) */}
              {webhookPreview && (
                <div className="mt-3 p-3.5 rounded-xl bg-[#1E1F22] border border-[#2B2D31] text-xs shadow-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-5 h-5 rounded-full bg-cyan-600 flex items-center justify-center text-[10px] font-bold text-white">
                        AG
                      </div>
                      <span className="font-bold text-slate-200 text-xs">AgentGuard SecOps</span>
                      <span className="px-1 py-0.2 rounded bg-[#5865F2] text-[9px] font-bold text-white uppercase">BOT</span>
                    </div>
                    <span className="text-[10px] text-emerald-400 font-mono font-bold bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800/60">
                      ● DISPATCH SUCCESS (200 OK)
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-300 font-medium">{webhookPreview.content}</p>

                  {webhookPreview.embeds && webhookPreview.embeds[0] && (
                    <div className="p-3 rounded-lg bg-[#2B2D31] border-l-4 border-cyan-400 space-y-2">
                      <div className="font-bold text-white text-xs">
                        {webhookPreview.embeds[0].title}
                      </div>
                      <div className="text-[11px] text-slate-300">
                        {webhookPreview.embeds[0].description}
                      </div>
                      {webhookPreview.embeds[0].fields && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1 border-t border-slate-700/50">
                          {webhookPreview.embeds[0].fields.map((f, i) => (
                            <div key={i} className="text-[10px]">
                              <span className="text-slate-400 font-bold block">{f.name}</span>
                              <span className="text-slate-200 font-mono">{f.value}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="text-[9px] text-slate-400 pt-1">
                        {webhookPreview.embeds[0].footer?.text} • {new Date().toLocaleTimeString()}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Global Security Controls & Endpoints (5 cols) */}
        <div className="lg:col-span-5 rounded-2xl bg-[#0B1326] border border-slate-800 p-6 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 pb-4 border-b border-slate-800">
              <Lock className="w-5 h-5 text-cyan-400" />
              <h3 className="text-base font-bold text-white tracking-tight">
                Gateway Enforcement Rules
              </h3>
            </div>

            <div className="space-y-3">
              <label className="flex items-start space-x-3 p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={strictZeroTrust}
                  onChange={(e) => setStrictZeroTrust(e.target.checked)}
                  className="w-4 h-4 rounded text-cyan-500 bg-slate-800 border-slate-700 mt-0.5"
                />
                <div>
                  <div className="text-xs font-bold text-white">Strict Zero-Trust RBAC</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    Authentication alone is never authorization. Require explicit entitlement check on every request.
                  </div>
                </div>
              </label>

              <label className="flex items-start space-x-3 p-3 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifyOnCritical}
                  onChange={(e) => setNotifyOnCritical(e.target.checked)}
                  className="w-4 h-4 rounded text-rose-500 bg-slate-800 border-slate-700 mt-0.5"
                />
                <div>
                  <div className="text-xs font-bold text-white">Webhook on Critical Attacks</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    Dispatch instant push notifications when 90+ threat score or prompt injection occurs.
                  </div>
                </div>
              </label>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <label className="block text-[10px] uppercase font-bold text-slate-400">
                  Global Rate Limit (Req / Min / Agent)
                </label>
                <input
                  type="number"
                  value={rateLimit}
                  onChange={(e) => setRateLimit(Number(e.target.value))}
                  className="w-full px-3 py-1.5 rounded-lg bg-[#070B14] border border-slate-700 text-xs font-mono text-cyan-300 focus:outline-none"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <label className="block text-[10px] uppercase font-bold text-slate-400">
                  Compliance Audit Retention
                </label>
                <select
                  value={auditRetentionDays}
                  onChange={(e) => setAuditRetentionDays(Number(e.target.value))}
                  className="w-full px-3 py-1.5 rounded-lg bg-[#070B14] border border-slate-700 text-xs text-white focus:outline-none"
                >
                  <option value={90}>90 Days (Standard)</option>
                  <option value={180}>180 Days (ISO 27001)</option>
                  <option value={365}>365 Days (SOC2 Type II)</option>
                  <option value={730}>730 Days (HIPAA / Financial)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <button
              type="submit"
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-950/50 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>Save & Propagate Policies</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
