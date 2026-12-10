import React, { useState } from 'react';
import { Search, Sun, Moon, Sparkles, Activity, RefreshCw } from 'lucide-react';

interface HeaderProps {
  onSearch: (symbol: string) => void;
  currentSymbol: string;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  isProMode: boolean;
  setIsProMode: (val: boolean) => void;
  lastUpdated: string;
  onRefresh: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onSearch,
  currentSymbol,
  isDarkMode,
  setIsDarkMode,
  isProMode,
  setIsProMode,
  lastUpdated,
  onRefresh,
}) => {
  const [searchInput, setSearchInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      onSearch(searchInput);
      setSearchInput('');
    }
  };

  const quickTickers = ['AAPL', 'MSFT', 'GOOGL', 'NVDA', 'TSLA', 'AMZN'];

  return (
    <header className={`border-b ${isDarkMode ? 'border-slate-800 bg-slate-950/80' : 'border-slate-200 bg-white/80'} backdrop-blur-xl sticky top-0 z-50 transition-colors`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-emerald-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className={`text-xl font-black tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  ArthIQ
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  Wealth Intelligence
                </span>
              </div>
              <p className="text-xs text-slate-400">See the true value behind every ticker</p>
            </div>
          </div>

          {/* Search & Quick Chips */}
          <div className="flex flex-col sm:flex-row items-center gap-2 w-full md:w-auto">
            <form onSubmit={handleSubmit} className="relative w-full sm:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search ticker (e.g., AAPL, GOOGL)..."
                className={`w-full pl-10 pr-4 py-2 rounded-xl text-sm border transition-all outline-none ${
                  isDarkMode 
                    ? 'bg-slate-900/80 border-slate-700/80 text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20' 
                    : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20'
                }`}
              />
            </form>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto py-1">
              {quickTickers.map((ticker) => (
                <button
                  key={ticker}
                  onClick={() => onSearch(ticker)}
                  className={`px-2.5 py-1 text-xs font-mono font-medium rounded-lg border transition-all ${
                    currentSymbol === ticker
                      ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm shadow-indigo-500/30'
                      : isDarkMode
                      ? 'bg-slate-900/50 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-800'
                      : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  {ticker}
                </button>
              ))}
            </div>
          </div>

          {/* Controls & Status */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            {/* Timestamp & Refresh */}
            <div className="hidden xl:flex items-center gap-1.5 text-xs text-slate-400 font-mono">
              <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>Synced: {lastUpdated}</span>
              <button 
                onClick={onRefresh}
                title="Force Refresh Live Data"
                className="p-1 hover:text-indigo-400 transition-colors ml-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Beginner / Pro Toggle */}
            <div className={`flex items-center p-1 rounded-xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
              <button
                onClick={() => setIsProMode(false)}
                className={`px-3 py-1 text-xs font-medium rounded-lg transition-all ${
                  !isProMode 
                    ? 'bg-emerald-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                🌱 Beginner
              </button>
              <button
                onClick={() => setIsProMode(true)}
                className={`px-3 py-1 text-xs font-medium rounded-lg transition-all ${
                  isProMode 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                📊 Pro Mode
              </button>
            </div>

            {/* Day / Night Mode Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-xl border transition-all ${
                isDarkMode 
                  ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800' 
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
              title={isDarkMode ? 'Switch to Day Mode' : 'Switch to Night Mode'}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
