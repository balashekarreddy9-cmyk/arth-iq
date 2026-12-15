import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { MetricCard } from './components/MetricCard';
import { fetchStockData } from './services/api';
import { StockData } from './types/stock';
import { INSTITUTIONAL_METRIC_CATEGORIES } from './data/metrics';
import { TrendingUp, ShieldAlert, Award, FileText, ArrowUpRight, ArrowDownRight, Layers, HelpCircle, Activity, BookOpen } from 'lucide-react';

export function App() {
  const [currentTicker, setCurrentTicker] = useState('GOOGL');
  const [stockData, setStockData] = useState<StockData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isBeginnerMode, setIsBeginnerMode] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'terminal' | 'financials' | 'thesis'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const loadStock = async (ticker: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchStockData(ticker);
      setStockData(data);
      setCurrentTicker(data.ticker);
    } catch {
      setError('Failed to fetch stock intelligence. Please try another ticker.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStock('GOOGL');
  }, []);

  // Filter categories and metrics for the Institutional Terminal tab
  const filteredCategories = INSTITUTIONAL_METRIC_CATEGORIES.map(category => ({
    ...category,
    metrics: category.metrics.filter(metric => 
      metric.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      metric.beginnerDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      metric.proDefinition.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => 
    selectedCategory === 'all' || category.id === selectedCategory
  ).filter(category => category.metrics.length > 0);

  return (
    <div className={`min-h-screen font-sans ${isDarkMode ? 'bg-[#07090E] text-slate-100' : 'bg-slate-100 text-slate-900'}`}>
      
      {/* Header */}
      <Header
        onSearch={loadStock}
        currentTicker={currentTicker}
        isBeginnerMode={isBeginnerMode}
        setIsBeginnerMode={setIsBeginnerMode}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        onRefresh={() => loadStock(currentTicker)}
        lastUpdated={stockData?.lastUpdated || 'Just now'}
      />

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {loading && !stockData ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <div className="w-12 h-12 rounded-full border-4 border-indigo-500 border-t-transparent animate-spin" />
            <p className="text-sm font-mono text-slate-400">Loading institutional intelligence for {currentTicker}...</p>
          </div>
        ) : error ? (
          <div className="p-6 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-center">
            <p>{error}</p>
          </div>
        ) : stockData ? (
          <>
            {/* Ticker Hero Card */}
            <div className={`p-6 sm:p-8 rounded-3xl border transition-all relative overflow-hidden ${
              isDarkMode 
                ? 'bg-slate-900/60 border-white/10 backdrop-blur-xl shadow-2xl shadow-indigo-500/5' 
                : 'bg-white border-slate-200 shadow-xl'
            }`}>
              {/* Background Glow */}
              <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl sm:text-4xl font-extrabold tracking-tight font-mono">
                      {stockData.ticker}
                    </span>
                    <span className="text-sm px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-medium">
                      {stockData.name}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 flex items-center gap-2">
                    <span>Currency: <strong className="text-slate-200">{stockData.currency}</strong></span>
                    <span>•</span>
                    <span>Exchange: <strong className="text-slate-200">NASDAQ / NYSE</strong></span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-emerald-400">
                      <Activity className="w-3 h-3" /> Real-Time Engine Active
                    </span>
                  </p>
                </div>

                <div className="flex items-baseline gap-4">
                  <div>
                    <div className="text-3xl sm:text-4xl font-black font-mono tracking-tight">
                      ${stockData.price.toFixed(2)}
                    </div>
                    <div className={`flex items-center gap-1.5 text-sm font-semibold font-mono mt-1 ${
                      stockData.change >= 0 ? 'text-emerald-400' : 'text-rose-400'
                    }`}>
                      {stockData.change >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                      <span>{stockData.change >= 0 ? '+' : ''}{stockData.change.toFixed(2)}</span>
                      <span>({stockData.changePercent >= 0 ? '+' : ''}{stockData.changePercent.toFixed(2)}%)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="flex items-center gap-2 mt-8 border-t border-white/10 pt-4 overflow-x-auto">
                {[
                  { id: 'overview', label: '📊 Overview & Summary', icon: TrendingUp },
                  { id: 'terminal', label: '🏛️ Institutional Terminal (60+ Metrics)', icon: BookOpen },
                  { id: 'financials', label: '📑 Financial Statements', icon: FileText },
                  { id: 'thesis', label: '💡 Bull & Bear Thesis', icon: Award }
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
                        activeTab === tab.id
                          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25'
                          : 'bg-slate-800/40 text-slate-400 hover:text-white hover:bg-slate-800/80'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-8 animate-fade-in">
                {/* Metric Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  <MetricCard
                    title="Market Cap"
                    value={stockData.marketCap}
                    change="+2.4% vs sector"
                    isPositive={true}
                    beginnerTooltip={isBeginnerMode ? "Total dollar market value of a company's outstanding shares." : undefined}
                    isDarkMode={isDarkMode}
                  />
                  <MetricCard
                    title="P/E Ratio"
                    value={stockData.peRatio.toFixed(1)}
                    change={stockData.peRatio > 30 ? 'Growth Premium' : 'Value Range'}
                    isPositive={stockData.peRatio < 35}
                    beginnerTooltip={isBeginnerMode ? 'Price-to-Earnings ratio. How much investors are willing to pay for $1 of earnings.' : undefined}
                    isDarkMode={isDarkMode}
                  />
                  <MetricCard
                    title="Diluted EPS"
                    value={`$${stockData.eps.toFixed(2)}`}
                    change="Trailing Twelve Months"
                    isPositive={true}
                    beginnerTooltip={isBeginnerMode ? 'Earnings Per Share. Portion of a company profit allocated to each share of stock.' : undefined}
                    isDarkMode={isDarkMode}
                  />
                  <MetricCard
                    title="Dividend Yield"
                    value={`${stockData.dividendYield}%`}
                    change={stockData.dividendYield > 0 ? 'Annualized payout' : 'Non-dividend payer'}
                    isPositive={stockData.dividendYield > 0}
                    beginnerTooltip={isBeginnerMode ? 'Annual dividend payment expressed as a percentage of the current share price.' : undefined}
                    isDarkMode={isDarkMode}
                  />
                </div>

                {/* Secondary Stats & Range */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className={`p-6 rounded-3xl border ${isDarkMode ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-200'}`}>
                    <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-indigo-400" />
                      <span>Trading Range (52-Week)</span>
                    </h3>
                    <div className="space-y-4">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-slate-400">Low: ${stockData.low52}</span>
                        <span className="text-slate-200 font-bold">Current: ${stockData.price}</span>
                        <span className="text-slate-400">High: ${stockData.high52}</span>
                      </div>
                      <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full rounded-full"
                          style={{ width: `${Math.min(100, Math.max(10, ((stockData.price - stockData.low52) / (stockData.high52 - stockData.low52)) * 100))}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className={`p-6 rounded-3xl border ${isDarkMode ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-200'}`}>
                    <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
                      <Activity className="w-4 h-4 text-emerald-400" />
                      <span>Volume & Liquidity</span>
                    </h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Volume</span>
                        <span className="font-mono font-medium text-white">{stockData.volume}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Average Volume</span>
                        <span className="font-mono font-medium text-white">{stockData.avgVolume}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Beta (Volatility)</span>
                        <span className="font-mono font-medium text-indigo-400">{stockData.beta}</span>
                      </div>
                    </div>
                  </div>

                  <div className={`p-6 rounded-3xl border ${isDarkMode ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-200'}`}>
                    <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-amber-400" />
                      <span>ArthIQ Analyst Verdict</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {stockData.ticker} exhibits <strong className="text-emerald-400">robust fundamentals</strong> with sustainable cash flows and competitive market dominance. Review the Bull & Bear thesis tab for deeper insights.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: INSTITUTIONAL TERMINAL (60+ METRICS) */}
            {activeTab === 'terminal' && (
              <div className="space-y-8 animate-fade-in">
                
                {/* Search & Category Filter Bar */}
                <div className={`p-6 rounded-3xl border flex flex-col md:flex-row items-center justify-between gap-4 ${
                  isDarkMode ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-200'
                }`}>
                  <div className="w-full md:w-96">
                    <input
                      type="text"
                      placeholder="Search any metric (e.g., P/E, ROIC, Debt, Beta)..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl text-sm border outline-none font-medium transition-all ${
                        isDarkMode 
                          ? 'bg-slate-800/80 border-white/10 text-white placeholder-slate-500 focus:border-indigo-500' 
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-indigo-600'
                      }`}
                    />
                  </div>

                  <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
                    <button
                      onClick={() => setSelectedCategory('all')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                        selectedCategory === 'all'
                          ? 'bg-indigo-600 text-white shadow-md'
                          : 'bg-slate-800/40 text-slate-400 hover:text-white'
                      }`}
                    >
                      All Categories
                    </button>
                    {INSTITUTIONAL_METRIC_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                          selectedCategory === cat.id
                            ? 'bg-indigo-600 text-white shadow-md'
                            : 'bg-slate-800/40 text-slate-400 hover:text-white'
                        }`}
                      >
                        {cat.title.split(' ')[0]} {cat.title.split(' ')[1] || ''}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Categories & Metric Cards List */}
                <div className="space-y-10">
                  {filteredCategories.map((category) => (
                    <div key={category.id} className="space-y-4">
                      <div className="border-b border-white/10 pb-3">
                        <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                          {category.title}
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">{category.subtitle}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {category.metrics.map((metric, idx) => (
                          <div 
                            key={idx}
                            className={`p-5 rounded-2xl border transition-all hover:border-indigo-500/50 group flex flex-col justify-between ${
                              isDarkMode ? 'bg-slate-900/40 border-white/10 hover:bg-slate-900/80' : 'bg-white border-slate-200 shadow-sm'
                            }`}
                          >
                            <div className="space-y-3">
                              <div className="flex items-start justify-between gap-2">
                                <h4 className="font-bold text-sm text-slate-100 group-hover:text-indigo-400 transition-colors">
                                  {metric.name}
                                </h4>
                                <span className="text-xs font-mono px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                                  {metric.unit}
                                </span>
                              </div>

                              <p className="text-xs text-slate-300 leading-relaxed">
                                {isBeginnerMode ? metric.beginnerDescription : metric.proDefinition}
                              </p>
                            </div>

                            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                              <span className="text-slate-500">{isBeginnerMode ? 'Beginner Mode' : 'Pro Analyst'}</span>
                              <span className="text-emerald-400 font-bold">Active</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* TAB 3: FINANCIAL STATEMENTS */}
            {activeTab === 'financials' && (
              <div className="space-y-8 animate-fade-in">
                
                {/* Balance Sheet */}
                <div className={`p-6 sm:p-8 rounded-3xl border ${isDarkMode ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-200'}`}>
                  <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-indigo-400" />
                    <span>Balance Sheet Summary</span>
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm font-mono">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase">
                          <th className="py-3 px-4">Metric</th>
                          {stockData.balanceSheet.years.map((y) => (
                            <th key={y} className="py-3 px-4 text-right">{y}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 text-slate-200">
                        {stockData.balanceSheet.rows.map((row, idx) => (
                          <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                            <td className="py-3.5 px-4 font-sans font-medium text-white">{row.label}</td>
                            {row.values.map((val, vIdx) => (
                              <td key={vIdx} className="py-3.5 px-4 text-right text-indigo-300">{val}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Income Statement */}
                <div className={`p-6 sm:p-8 rounded-3xl border ${isDarkMode ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-200'}`}>
                  <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-emerald-400" />
                    <span>Income Statement Summary</span>
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm font-mono">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase">
                          <th className="py-3 px-4">Metric</th>
                          {stockData.incomeStatement.years.map((y) => (
                            <th key={y} className="py-3 px-4 text-right">{y}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 text-slate-200">
                        {stockData.incomeStatement.rows.map((row, idx) => (
                          <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                            <td className="py-3.5 px-4 font-sans font-medium text-white">{row.label}</td>
                            {row.values.map((val, vIdx) => (
                              <td key={vIdx} className="py-3.5 px-4 text-right text-emerald-300">{val}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Cash Flow Statement */}
                <div className={`p-6 sm:p-8 rounded-3xl border ${isDarkMode ? 'bg-slate-900/60 border-white/10' : 'bg-white border-slate-200'}`}>
                  <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-cyan-400" />
                    <span>Cash Flow Statement Summary</span>
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm font-mono">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase">
                          <th className="py-3 px-4">Metric</th>
                          {stockData.cashFlow.years.map((y) => (
                            <th key={y} className="py-3 px-4 text-right">{y}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 text-slate-200">
                        {stockData.cashFlow.rows.map((row, idx) => (
                          <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                            <td className="py-3.5 px-4 font-sans font-medium text-white">{row.label}</td>
                            {row.values.map((val, vIdx) => (
                              <td key={vIdx} className="py-3.5 px-4 text-right text-cyan-300">{val}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

            {/* TAB 4: THESIS & RISK */}
            {activeTab === 'thesis' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
                
                {/* Bull Thesis */}
                <div className={`p-6 sm:p-8 rounded-3xl border ${isDarkMode ? 'bg-slate-900/60 border-emerald-500/20' : 'bg-white border-emerald-200'}`}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">Bull Thesis (Growth Drivers)</h3>
                      <p className="text-xs text-slate-400">Key catalysts supporting long-term appreciation</p>
                    </div>
                  </div>
                  <ul className="space-y-4">
                    {stockData.bullThesis.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                        <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-mono text-xs shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bear Thesis & Risks */}
                <div className={`p-6 sm:p-8 rounded-3xl border ${isDarkMode ? 'bg-slate-900/60 border-rose-500/20' : 'bg-white border-rose-200'}`}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                      <ShieldAlert className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">Bear Thesis & Risk Factors</h3>
                      <p className="text-xs text-slate-400">Primary headwinds and downside risks</p>
                    </div>
                  </div>
                  <ul className="space-y-4">
                    {stockData.bearThesis.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                        <span className="w-6 h-6 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center font-mono text-xs shrink-0 mt-0.5">
                          !
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                  {stockData.riskFlags && stockData.riskFlags.length > 0 && (
                    <div className="mt-6 pt-6 border-t border-white/10">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-rose-400 mb-3">Key Compliance & Market Risks</h4>
                      <div className="space-y-2">
                        {stockData.riskFlags.map((risk, idx) => (
                          <div key={idx} className="p-3 rounded-xl bg-rose-500/5 border border-rose-500/10 text-xs text-slate-300">
                            • {risk}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

              </div>
            )}
          </>
        ) : null}

      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-20 py-8 text-center text-xs text-slate-500 font-mono">
        <p>ArthIQ Wealth Intelligence Engine • Built with precision data & modern glassmorphism UI.</p>
      </footer>
    </div>
  );
}
export default App;
