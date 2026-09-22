import React from 'react';

export const TrustScoreGauge = ({ score = 85, size = 64, strokeWidth = 6, showLabel = true }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const safeScore = Math.min(Math.max(score, 0), 100);
  const strokeDashoffset = circumference - (safeScore / 100) * circumference;

  let strokeColor = '#10B981'; // green > 85
  let glowColor = 'rgba(16, 185, 129, 0.3)';
  if (safeScore < 70) {
    strokeColor = '#EF4444'; // red
    glowColor = 'rgba(239, 68, 68, 0.3)';
  } else if (safeScore < 85) {
    strokeColor = '#F59E0B'; // orange
    glowColor = 'rgba(245, 158, 11, 0.3)';
  }

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90" width={size} height={size}>
          {/* Background track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#1E293B"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Active progress */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
            style={{ filter: `drop-shadow(0 0 4px ${glowColor})` }}
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className="font-mono font-bold text-white tracking-tight" style={{ fontSize: size * 0.28 }}>
            {safeScore}
          </span>
          {size >= 64 && (
            <span className="text-[9px] text-slate-400 font-semibold -mt-1">/100</span>
          )}
        </div>
      </div>
      {showLabel && (
        <span className="text-[11px] font-semibold text-slate-400 mt-1 uppercase tracking-wider">
          Trust Score
        </span>
      )}
    </div>
  );
};
