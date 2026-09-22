import React from 'react';
import { ShieldCheck, ShieldAlert, Clock, Ban, CheckCircle, AlertTriangle } from 'lucide-react';

export const StatusBadge = ({ status, size = 'sm', showIcon = true }) => {
  const norm = (status || '').toUpperCase();

  let style = 'bg-slate-800 text-slate-300 border-slate-700';
  let Icon = ShieldCheck;
  let label = status;

  if (norm === 'ALLOW' || norm === 'ALLOWED' || norm === 'ACTIVE' || norm === 'PASSED' || norm === 'COMPLETED' || norm === 'LOW') {
    style = 'bg-emerald-950/70 text-emerald-400 border-emerald-600/60 shadow-sm shadow-emerald-950/50';
    Icon = CheckCircle;
    label = norm === 'ALLOW' ? 'ALLOWED' : norm;
  } else if (norm === 'PENDING_APPROVAL' || norm === 'PENDING' || norm === 'WARNING' || norm === 'HIGH') {
    style = 'bg-purple-950/70 text-purple-300 border-purple-600/60 shadow-sm shadow-purple-950/50';
    Icon = Clock;
    label = norm === 'PENDING_APPROVAL' ? 'PENDING APPROVAL' : norm;
  } else if (norm === 'BLOCK' || norm === 'BLOCKED' || norm === 'CRITICAL' || norm === 'FAILED' || norm === 'DISABLED' || norm === 'REJECTED') {
    style = 'bg-rose-950/70 text-rose-400 border-rose-600/60 shadow-sm shadow-rose-950/50';
    Icon = Ban;
    label = norm === 'BLOCK' ? 'BLOCKED' : norm;
  } else if (norm === 'MEDIUM' || norm === 'MONITOR' || norm === 'SUSPENDED') {
    style = 'bg-amber-950/70 text-amber-300 border-amber-600/60 shadow-sm shadow-amber-950/50';
    Icon = AlertTriangle;
    label = norm;
  } else if (norm === 'INFO') {
    style = 'bg-cyan-950/70 text-cyan-300 border-cyan-600/60 shadow-sm shadow-cyan-950/50';
    Icon = ShieldCheck;
  }

  const sizeClasses = {
    xs: 'text-[10px] px-1.5 py-0.5 space-x-1',
    sm: 'text-xs px-2.5 py-1 space-x-1.5',
    md: 'text-sm px-3.5 py-1.5 space-x-2 font-bold',
  }[size] || 'text-xs px-2.5 py-1 space-x-1.5';

  return (
    <span className={`inline-flex items-center rounded-md font-mono font-semibold border ${sizeClasses} ${style}`}>
      {showIcon && <Icon className="w-3.5 h-3.5 flex-shrink-0" />}
      <span>{label}</span>
    </span>
  );
};
