import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const MetricCard = ({
  title,
  value = 0,
  icon: Icon,
  accentColor = 'cyan', // cyan, green, purple, red, orange, blue
  subtitle,
  trend,
  trendPositive = true,
  onClick,
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(String(value).replace(/,/g, '')) || 0;
    if (end === 0) {
      setDisplayValue(0);
      return;
    }
    const duration = 900;
    const stepTime = 25;
    const totalSteps = duration / stepTime;
    const increment = end / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayValue(end);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  const colorStyles = {
    cyan: {
      border: 'hover:border-cyan-500/50',
      glow: 'hover:shadow-glow-cyan',
      iconBg: 'bg-cyan-950/60 text-cyan-400 border border-cyan-800/40',
      badge: 'text-cyan-400',
      gradient: 'from-cyan-500/10 to-transparent',
    },
    green: {
      border: 'hover:border-emerald-500/50',
      glow: 'hover:shadow-glow-green',
      iconBg: 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/40',
      badge: 'text-emerald-400',
      gradient: 'from-emerald-500/10 to-transparent',
    },
    purple: {
      border: 'hover:border-purple-500/50',
      glow: 'hover:shadow-glow-purple',
      iconBg: 'bg-purple-950/60 text-purple-400 border border-purple-800/40',
      badge: 'text-purple-400',
      gradient: 'from-purple-500/10 to-transparent',
    },
    red: {
      border: 'hover:border-rose-500/50',
      glow: 'hover:shadow-glow-red',
      iconBg: 'bg-rose-950/60 text-rose-400 border border-rose-800/40',
      badge: 'text-rose-400',
      gradient: 'from-rose-500/10 to-transparent',
    },
    orange: {
      border: 'hover:border-amber-500/50',
      glow: 'hover:shadow-glow-orange',
      iconBg: 'bg-amber-950/60 text-amber-400 border border-amber-800/40',
      badge: 'text-amber-400',
      gradient: 'from-amber-500/10 to-transparent',
    },
    blue: {
      border: 'hover:border-blue-500/50',
      glow: 'hover:shadow-glow-blue',
      iconBg: 'bg-blue-950/60 text-blue-400 border border-blue-800/40',
      badge: 'text-blue-400',
      gradient: 'from-blue-500/10 to-transparent',
    },
  }[accentColor] || colorStyles.cyan;

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={`relative overflow-hidden rounded-xl bg-[#0B1326] border border-slate-800/90 p-5 shadow-lg transition-all duration-300 ${colorStyles.border} ${colorStyles.glow} ${onClick ? 'cursor-pointer' : ''}`}
    >
      {/* Background soft gradient wash */}
      <div className={`absolute -right-8 -top-8 w-32 h-32 rounded-full bg-gradient-to-br ${colorStyles.gradient} blur-2xl pointer-events-none`} />

      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          {title}
        </span>
        {Icon && (
          <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${colorStyles.iconBg}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      <div className="mt-4 flex items-baseline justify-between">
        <div className="text-3xl font-extrabold font-mono text-white tracking-tight">
          {displayValue.toLocaleString()}
        </div>
        {trend && (
          <div className={`text-xs font-semibold flex items-center space-x-1 ${trendPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
            <span>{trend}</span>
          </div>
        )}
      </div>

      {subtitle && (
        <div className="mt-2 text-xs text-slate-400 font-medium">
          {subtitle}
        </div>
      )}
    </motion.div>
  );
};
