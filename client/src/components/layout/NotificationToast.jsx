import React from 'react';
import { useGateway } from '../../context/GatewayContext';
import { CheckCircle2, AlertTriangle, AlertOctagon, Info } from 'lucide-react';

export const NotificationToast = () => {
  const { toast } = useGateway();

  if (!toast) return null;

  const config = {
    success: {
      bg: 'bg-emerald-950/90 border-emerald-600 text-emerald-200',
      icon: CheckCircle2,
      iconColor: 'text-emerald-400',
    },
    error: {
      bg: 'bg-rose-950/90 border-rose-600 text-rose-200',
      icon: AlertOctagon,
      iconColor: 'text-rose-400',
    },
    warning: {
      bg: 'bg-amber-950/90 border-amber-600 text-amber-200',
      icon: AlertTriangle,
      iconColor: 'text-amber-400',
    },
    info: {
      bg: 'bg-cyan-950/90 border-cyan-600 text-cyan-200',
      icon: Info,
      iconColor: 'text-cyan-400',
    },
  }[toast.type] || {
    bg: 'bg-slate-900 border-slate-700 text-slate-200',
    icon: Info,
    iconColor: 'text-blue-400',
  };

  const Icon = config.icon;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce-short">
      <div className={`flex items-center space-x-3 px-4 py-3 rounded-xl border shadow-xl backdrop-blur-md ${config.bg}`}>
        <Icon className={`w-5 h-5 flex-shrink-0 ${config.iconColor}`} />
        <span className="text-sm font-semibold">{toast.message}</span>
      </div>
    </div>
  );
};
