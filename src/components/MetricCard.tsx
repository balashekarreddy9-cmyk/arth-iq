import React, { useState } from 'react';
import { HelpCircle } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  tooltip: string;
  isDarkMode: boolean;
  isPositive?: boolean;
  isMonospace?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  tooltip,
  isDarkMode,
  isPositive,
  isMonospace = true,
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className={`relative p-5 rounded-2xl border transition-all duration-300 group ${
      isDarkMode
        ? 'bg-slate-900/75 border-white/[0.08] hover:border-indigo-500/50 shadow-xl shadow-black/20'
        : 'bg-white border-slate-200 hover:border-indigo-500/40 shadow-sm'
    } backdrop-blur-xl`}>
      
      {/* Specular Rim Top Highlight */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50" />

      <div className="flex items-center justify-between mb-2">
        <span className={`text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          {title}
        </span>
        <div className="relative">
          <button
            onClick={() => setShowTooltip(!showTooltip)}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            className="text-slate-400 hover:text-indigo-400 transition-colors p-1"
            aria-label={`Learn more about ${title}`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
          </button>

          {/* Tooltip Popup */}
          {showTooltip && (
            <div className="absolute right-0 bottom-full mb-2 w-64 p-3 rounded-xl bg-slate-950 text-slate-200 text-xs shadow-2xl border border-indigo-500/30 z-50 pointer-events-none animate-in fade-in zoom-in-95">
              <p className="font-semibold text-indigo-300 mb-1">Learn Why 💡</p>
              <p className="leading-relaxed">{tooltip}</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-baseline justify-between">
        <div className={`text-2xl font-bold tracking-tight ${isMonospace ? 'font-mono' : ''} ${
          isPositive === true ? 'text-emerald-400' : isPositive === false ? 'text-rose-400' : isDarkMode ? 'text-white' : 'text-slate-900'
        }`}>
          {value}
        </div>
        {subtitle && (
          <span className={`text-xs font-mono ${isPositive === true ? 'text-emerald-400 font-semibold' : 'text-slate-400'}`}>
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
};
