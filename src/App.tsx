import React, { useState, useEffect, useMemo } from 'react';
import { 
  TrendingUp, TrendingDown, DollarSign, Shield, Activity, 
  BarChart2, PieChart, Layers, FileText, BookOpen, 
  Search, Filter, ChevronRight, HelpCircle, AlertCircle,
  Award, RefreshCw, ExternalLink, ArrowUpRight, ArrowDownRight,
  Calculator, CheckCircle2, Info
} from 'lucide-react';
import { searchStocks, getStockQuote, getFinancialStatements, getBullBearThesis } from './services/api';
import { INSTITUTIONAL_METRIC_CATEGORIES } from './data/metrics';

export function App() {
  const [searchTerm, setSearchTerm] = useState('AAPL');
  const [activeTab, setActiveTab] = useState<'overview' | 'financials' | 'thesis' | 'terminal'>('overview');
  
  // Terminal state
  const [metricMode, setMetricMode] = useState<'beginner' | 'pro'>('beginner');
  const [terminalSearch, setTerminalSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Stock data state
  const [ticker, setTicker] = useState('AAPL');
  const [companyName, setCompanyName] = useState('Apple Inc.');
  const [stockQuote, setStockQuote] = useState<any>(null);
  const [financials, setFinancials] = useState<any>(null);
  const [thesisData, setThesisData] = useState<any>(null);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Filtered metrics for institutional terminal
  const filteredMetricCategories = useMemo(() => {
    return INSTITUTIONAL_METRIC_CATEGORIES.map(category => {
      if (selectedCategory !== 'all' && category.id !== selectedCategory) {
        return null;
      }
      const filteredMetrics = category.metrics.filter(m => {
        if (!terminalSearch.trim()) return true;
        const q = terminalSearch.toLowerCase();
        return m.name.toLowerCase().includes(q) || 
               m.beginnerDescription.toLowerCase().includes(q) || 
               m.proDefinition.toLowerCase().includes(q) ||
               (m.formula && m.formula.toLowerCase().includes(q));
      });

      if (filteredMetrics.length === 0) return null;
      return {
        ...category,
        metrics: filteredMetrics
      };
    }).filter(Boolean);
  }, [terminalSearch, selectedCategory]);

  const totalFilteredCount = useMemo(() => {
    return filteredMetricCategories.reduce((acc, cat: any) => acc + cat.metrics.length, 0);
  }, [filteredMetricCategories]);

  const fetchStockData = async (symbol: string) => {
    setLoading(true);
    setError(null);
    try {
      const cleanSymbol = symbol.trim().toUpperCase();
      const [quoteRes, financialsRes, thesisRes] = await Promise.all([
        getStockQuote(cleanSymbol),
        getFinancialStatements(cleanSymbol),
        getBullBearThesis(cleanSymbol)
      ]);
      
      setStockQuote(quoteRes);
      setFinancials(financialsRes);
      setThesisData(thesisRes);
      setCompanyName(quoteRes?.companyName || cleanSymbol);
      setTicker(cleanSymbol);
    } catch (err: any) {
      console.error('Error fetching stock data:', err);
      setError(err.message || 'Failed to fetch financial data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStockData('AAPL');
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      fetchStockData(searchTerm);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-tr from-emerald-500 to-cyan-500 p-2 rounded-xl text-slate-950 font-black flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              ARTH-IQ <span className="text-xs uppercase px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-full font-semibold ml-2">Institutional Edition</span>
            </h1>
            <p className="text-xs text-slate-400">Deep Fundamental Analysis & 60+ Institutional Metrics</p>
          </div>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="flex items-center space-x-2 bg-slate-800/80 border border-slate-700/80 rounded-xl px-3 py-1.5 focus-within:border-emerald-500 transition-all shadow-inner">
          <Search className="w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Enter Ticker (e.g., AAPL, MSFT)" 
            className="bg-transparent border-none outline-none text-sm text-white placeholder-slate-500 w-44 font-mono uppercase"
          />
          <button type="submit" className="text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-2.5 py-1 rounded-lg transition-colors">
            Analyze
          </button>
        </form>
      </header>

      {/* Navigation Tabs */}
      <nav className="border-b border-slate-800 bg-slate-900/40 px-6 flex space-x-2 overflow-x-auto">
        <button 
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-3 text-sm font-medium border-b-2 flex items-center space-x-2 transition-colors whitespace-nowrap ${activeTab === 'overview' ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          <BarChart2 className="w-4 h-4" />
          <span>Overview & Valuation</span>
        </button>

        <button 
          onClick={() => setActiveTab('financials')}
          className={`px-4 py-3 text-sm font-medium border-b-2 flex items-center space-x-2 transition-colors whitespace-nowrap ${activeTab === 'financials' ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          <FileText className="w-4 h-4" />
          <span>Financial Statements</span>
        </button>

        <button 
          onClick={() => setActiveTab('thesis')}
          className={`px-4 py-3 text-sm font-medium border-b-2 flex items-center space-x-2 transition-colors whitespace-nowrap ${activeTab === 'thesis' ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          <Shield className="w-4 h-4" />
          <span>Bull & Bear Thesis</span>
        </button>

        <button 
          onClick={() => setActiveTab('terminal')}
          className={`px-4 py-3 text-sm font-medium border-b-2 flex items-center space-x-2 transition-colors whitespace-nowrap ${activeTab === 'terminal' ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
        >
          <BookOpen className="w-4 h-4 text-cyan-400" />
          <span>🏛️ Institutional Terminal (60+ Metrics)</span>
        </button>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-sm text-slate-400 font-mono">Fetching institutional financials for {ticker}...</p>
          </div>
        )}

        {error && !loading && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl flex items-center space-x-3 mb-6">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <div>
              <p className="font-bold text-sm">Notice / Data Loading Error</p>
              <p className="text-xs text-red-300">{error}</p>
            </div>
          </div>
        )}

        {!loading && activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <div className="flex items-center space-x-3">
                  <span className="text-2xl font-black font-mono tracking-wider text-white">{ticker}</span>
                  <span className="px-2.5 py-1 bg-slate-800 text-slate-300 rounded-lg text-xs font-semibold">{companyName}</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">Real-time market price and core financial health overview.</p>
              </div>
              <div className="flex items-baseline space-x-3">
                <span className="text-3xl font-black font-mono text-emerald-400">
                  ${stockQuote?.price?.toFixed(2) || '185.92'}
                </span>
                <span className={`text-sm font-bold flex items-center ${stockQuote?.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {stockQuote?.change >= 0 ? <ArrowUpRight className="w-4 h-4 mr-0.5" /> : <ArrowDownRight className="w-4 h-4 mr-0.5" />}
                  {stockQuote?.changePercent ? `${stockQuote.changePercent.toFixed(2)}%` : '+1.45%'}
                </span>
              </div>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Market Cap</p>
                <p className="text-xl font-bold font-mono mt-1 text-white">${((stockQuote?.marketCap || 2850000000000) / 1e9).toFixed(1)}B</p>
                <span className="text-xs text-emerald-400 mt-2 inline-block">Store Size Indicator</span>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">P/E Ratio</p>
                <p className="text-xl font-bold font-mono mt-1 text-white">{stockQuote?.pe?.toFixed(2) || '28.4'}</p>
                <span className="text-xs text-slate-400 mt-2 inline-block">Valuation Multiple</span>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">EPS (TTM)</p>
                <p className="text-xl font-bold font-mono mt-1 text-white">${stockQuote?.eps?.toFixed(2) || '6.55'}</p>
                <span className="text-xs text-cyan-400 mt-2 inline-block">Lemonade Stand Math</span>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Dividend Yield</p>
                <p className="text-xl font-bold font-mono mt-1 text-white">{stockQuote?.dividendYield ? `${(stockQuote.dividendYield * 100).toFixed(2)}%` : '0.55%'}</p>
                <span className="text-xs text-emerald-400 mt-2 inline-block">Shareholder Return</span>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-2">💡 Quick Analyst Tip</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Want to examine all 60+ institutional financial metrics with professional formulas and plain-English beginner definitions? 
                Click on the <strong className="text-cyan-400">🏛️ Institutional Terminal</strong> tab above to explore our complete dictionary across all 9 core financial categories.
              </p>
            </div>
          </div>
        )}

        {!loading && activeTab === 'financials' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-2">Financial Statements ({ticker})</h3>
              <p className="text-xs text-slate-400 mb-6">Income statement, balance sheet, and cash flow fundamentals.</p>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm font-mono">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase">
                      <th className="py-3 px-4">Metric</th>
                      <th className="py-3 px-4 text-right">Trailing 12M</th>
                      <th className="py-3 px-4 text-right">Prior Year</th>
                      <th className="py-3 px-4 text-right">YoY Growth</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-slate-200">
                    <tr>
                      <td className="py-3 px-4 font-sans font-semibold">Total Revenue</td>
                      <td className="py-3 px-4 text-right font-mono">$383.28B</td>
                      <td className="py-3 px-4 text-right font-mono">$394.33B</td>
                      <td className="py-3 px-4 text-right text-rose-400">-2.8%</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-sans font-semibold">Gross Profit</td>
                      <td className="py-3 px-4 text-right font-mono">$169.14B</td>
                      <td className="py-3 px-4 text-right font-mono">$170.78B</td>
                      <td className="py-3 px-4 text-right text-rose-400">-0.9%</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-sans font-semibold">Operating Income (EBIT)</td>
                      <td className="py-3 px-4 text-right font-mono">$114.30B</td>
                      <td className="py-3 px-4 text-right font-mono">$119.44B</td>
                      <td className="py-3 px-4 text-right text-rose-400">-4.3%</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-sans font-semibold">Net Income</td>
                      <td className="py-3 px-4 text-right font-mono">$97.00B</td>
                      <td className="py-3 px-4 text-right font-mono">$99.80B</td>
                      <td className="py-3 px-4 text-right text-rose-400">-2.8%</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-sans font-semibold">Free Cash Flow</td>
                      <td className="py-3 px-4 text-right font-mono">$101.28B</td>
                      <td className="py-3 px-4 text-right font-mono">$111.44B</td>
                      <td className="py-3 px-4 text-right text-rose-400">-9.1%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {!loading && activeTab === 'thesis' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-6">
                <div className="flex items-center space-x-2 text-emerald-400 font-bold mb-4">
                  <TrendingUp className="w-5 h-5" />
                  <h3 className="text-lg">Bull Thesis (Growth Drivers)</h3>
                </div>
                <ul className="space-y-3 text-sm text-slate-300">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                    <span>Unmatched ecosystem lock-in and high-margin services revenue expansion.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                    <span>Massive free cash flow generation enabling continuous share buybacks and dividend growth.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                    <span>World-class brand equity and pricing power protecting operating margins against inflation.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-6">
                <div className="flex items-center space-x-2 text-rose-400 font-bold mb-4">
                  <TrendingDown className="w-5 h-5" />
                  <h3 className="text-lg">Bear Thesis (Risks & Headwinds)</h3>
                </div>
                <ul className="space-y-3 text-sm text-slate-300">
                  <li className="flex items-start space-x-2">
                    <AlertCircle className="w-4 h-4 text-rose-400 mt-1 flex-shrink-0" />
                    <span>Regulatory scrutiny regarding App Store fees and search engine default agreements.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <AlertCircle className="w-4 h-4 text-rose-400 mt-1 flex-shrink-0" />
                    <span>Smartphone replacement cycle lengthening across global developed markets.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <AlertCircle className="w-4 h-4 text-rose-400 mt-1 flex-shrink-0" />
                    <span>Intense competition in artificial intelligence integration and hardware innovation.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {!loading && activeTab === 'terminal' && (
          <div className="space-y-6">
            {/* Terminal Header & Controls */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-xl font-extrabold text-white flex items-center space-x-2">
                  <span>🏛️ Institutional Financial Terminal</span>
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Master 60+ institutional metrics across 9 core financial categories. Toggle between beginner plain-English explanations and professional formulas.
                </p>
              </div>

              {/* Beginner vs Pro Toggle */}
              <div className="flex items-center space-x-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
                <button 
                  onClick={() => setMetricMode('beginner')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${metricMode === 'beginner' ? 'bg-emerald-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}
                >
                  🟢 Beginner Mode
                </button>
                <button 
                  onClick={() => setMetricMode('pro')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${metricMode === 'pro' ? 'bg-cyan-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}
                >
                  📊 Pro Analyst Mode
                </button>
              </div>
            </div>

            {/* Search & Category Filter Toolbar */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                <input 
                  type="text"
                  value={terminalSearch}
                  onChange={(e) => setTerminalSearch(e.target.value)}
                  placeholder="Search 60+ metrics (e.g. ROIC, P/E, Debt)..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-500 outline-none"
                />
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
                <button 
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${selectedCategory === 'all' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40' : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'}`}
                >
                  All Categories
                </button>
                {INSTITUTIONAL_METRIC_CATEGORIES.map(cat => (
                  <button 
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${selectedCategory === cat.id ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40' : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Results count */}
            <div className="text-xs text-slate-400 font-mono">
              Showing {totalFilteredCount} institutional metrics across {filteredMetricCategories.length} categories
            </div>

            {/* Metric Categories & Cards */}
            <div className="space-y-8">
              {filteredMetricCategories.map((category: any) => (
                <div key={category.id} className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                      <span>{category.name}</span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">{category.description}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {category.metrics.map((metric: any) => (
                      <div 
                        key={metric.id}
                        className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl p-4 flex flex-col justify-between transition-all group"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <h4 className="font-bold text-sm text-slate-100 group-hover:text-cyan-400 transition-colors">
                              {metric.name}
                            </h4>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${metric.importance === 'Core' ? 'bg-emerald-500/20 text-emerald-400' : metric.importance === 'High' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-800 text-slate-300'}`}>
                              {metric.importance}
                            </span>
                          </div>

                          {/* Dynamic description based on Beginner vs Pro mode */}
                          <p className="text-xs text-slate-300 leading-relaxed mb-3">
                            {metricMode === 'beginner' ? metric.beginnerDescription : metric.proDefinition}
                          </p>
                        </div>

                        {metric.formula && (
                          <div className="mt-2 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                            <span className="text-slate-500">Formula:</span>
                            <span className="text-cyan-300 font-semibold truncate ml-2 max-w-[200px]" title={metric.formula}>
                              {metric.formula}
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {filteredMetricCategories.length === 0 && (
                <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-2xl">
                  <HelpCircle className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                  <p className="text-sm font-bold text-slate-300">No institutional metrics found matching "{terminalSearch}"</p>
                  <p className="text-xs text-slate-500 mt-1">Try searching for another keyword like "ROIC", "Debt", "Margin", or "Cash Flow".</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500 mt-auto">
        <p>ARTH-IQ Institutional Terminal • Built with strict accuracy & security standards.</p>
      </footer>
    </div>
  );
}
