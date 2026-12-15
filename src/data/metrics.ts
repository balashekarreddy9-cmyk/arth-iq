export interface StockMetricCategory {
  id: string;
  title: string;
  beginnerTitle: string;
  iconName: string;
  metrics: {
    key: string;
    label: string;
    beginnerDesc: string;
    proDesc: string;
    valueKey: string;
    format?: 'currency' | 'percent' | 'number' | 'compact' | 'ratio';
  }[];
}

export const INSTITUTIONAL_METRIC_CATEGORIES: StockMetricCategory[] = [
  {
    id: 'store-size',
    title: 'Store Size & Price Tags',
    beginnerTitle: 'Store Size & Price Tags',
    iconName: 'Tag',
    metrics: [
      { key: 'price', label: 'Share Price', beginnerDesc: 'Cost of one tiny piece of the company.', proDesc: 'Current real-time market trading price per single equity share.', valueKey: 'price', format: 'currency' },
      { key: 'marketCap', label: 'Market Cap', beginnerDesc: 'Total price tag of the entire company if you bought every share.', proDesc: 'Total equity market valuation calculated as Share Price × Shares Outstanding.', valueKey: 'marketCap', format: 'compact' },
      { key: 'enterpriseValue', label: 'Enterprise Value (EV)', beginnerDesc: 'Real buyout price (Market cap plus total debt, minus cash in the bank).', proDesc: 'True economic acquisition cost: Market Cap + Total Debt - Cash & Equivalents.', valueKey: 'marketCap', format: 'compact' },
      { key: 'volume', label: 'Volume', beginnerDesc: 'Number of company shares traded today.', proDesc: 'Total aggregate share turnover executed during the current trading session.', valueKey: 'volume', format: 'compact' },
      { key: 'avgVolume', label: 'Average Volume', beginnerDesc: 'Normal daily shares traded over the last 90 days.', proDesc: '90-day average daily trading volume serving as a baseline for liquidity.', valueKey: 'avgVolume', format: 'compact' },
      { key: 'relativeVolume', label: 'Relative Volume', beginnerDesc: 'Today’s trading activity compared to normal days.', proDesc: 'Ratio of current volume relative to 90-day average, signaling abnormal institutional interest.', valueKey: 'volume', format: 'ratio' },
      { key: 'sharesOutstanding', label: 'Shares Outstanding', beginnerDesc: 'Total number of tiny pieces existing for this company.', proDesc: 'Total number of common shares issued and held by all shareholders.', valueKey: 'marketCap', format: 'compact' },
      { key: 'float', label: 'Float', beginnerDesc: 'Shares that regular everyday people can freely trade.', proDesc: 'Number of shares available for public trading excluding insider and restricted holdings.', valueKey: 'marketCap', format: 'compact' },
      { key: 'high52', label: '52-Week High', beginnerDesc: 'Highest price the stock reached over the past year.', proDesc: 'Maximum intra-day trading price achieved over the preceding 52 weeks.', valueKey: 'high52', format: 'currency' },
      { key: 'low52', label: '52-Week Low', beginnerDesc: 'Lowest price the stock reached over the past year.', proDesc: 'Minimum intra-day trading price touched over the preceding 52 weeks.', valueKey: 'low52', format: 'currency' },
      { key: 'bidAskSpread', label: 'Bid-Ask Spread', beginnerDesc: 'Gap between what buyers are offering and sellers are demanding.', proDesc: 'Difference between highest quoted purchase bid and lowest asking sell price.', valueKey: 'price', format: 'currency' },
      { key: 'afterHours', label: 'Pre-Market / After-Hours', beginnerDesc: 'Price when the main stock market is closed for the day.', proDesc: 'Extended-hours session pricing reflecting post-earnings or news momentum.', valueKey: 'price', format: 'currency' }
    ]
  },
  {
    id: 'valuation',
    title: 'Valuation Ratios',
    beginnerTitle: 'Is It a Good Deal?',
    iconName: 'Calculator',
    metrics: [
      { key: 'peRatio', label: 'Trailing P/E', beginnerDesc: 'Years of past profits it takes to equal the share price.', proDesc: 'Price-to-Earnings ratio based on trailing twelve months (TTM) net income.', valueKey: 'peRatio', format: 'ratio' },
      { key: 'forwardPe', label: 'Forward P/E', beginnerDesc: 'Years of expected future profits to equal the share price.', proDesc: 'Price-to-Earnings ratio calculated using consensus analyst forward EPS estimates.', valueKey: 'peRatio', format: 'ratio' },
      { key: 'shillerPe', label: 'Shiller P/E (CAPE)', beginnerDesc: 'Price compared to 10-year average inflation-adjusted profits.', proDesc: 'Cyclically Adjusted P/E ratio smoothing 10 years of earnings for economic cycles.', valueKey: 'peRatio', format: 'ratio' },
      { key: 'pegRatio', label: 'PEG Ratio', beginnerDesc: 'Price tag compared to how fast company profits are growing.', proDesc: 'P/E ratio divided by projected long-term annual earnings growth rate.', valueKey: 'peRatio', format: 'ratio' },
      { key: 'priceToSales', label: 'Price-to-Sales (P/S)', beginnerDesc: 'Company price divided by total customer sales.', proDesc: 'Market capitalization divided by total annual revenue (useful for pre-profit firms).', valueKey: 'peRatio', format: 'ratio' },
      { key: 'priceToBook', label: 'Price-to-Book (P/B)', beginnerDesc: 'Price tag vs. net worth value of all company equipment and stuff.', proDesc: 'Market price per share divided by book value per share (shareholders equity).', valueKey: 'peRatio', format: 'ratio' },
      { key: 'priceToFcf', label: 'Price-to-Free Cash Flow', beginnerDesc: 'Company price divided by real leftover cash in the register.', proDesc: 'Market capitalization divided by total annual free cash flow.', valueKey: 'peRatio', format: 'ratio' },
      { key: 'evEbitda', label: 'EV/EBITDA', beginnerDesc: 'True buyout price vs. basic operating profit before non-cash paper losses.', proDesc: 'Enterprise Value divided by Earnings Before Interest, Taxes, Depreciation, and Amortization.', valueKey: 'peRatio', format: 'ratio' },
      { key: 'evSales', label: 'EV/Sales', beginnerDesc: 'True buyout price vs. total customer sales.', proDesc: 'Enterprise Value divided by total revenue, accounting for debt and cash.', valueKey: 'peRatio', format: 'ratio' },
      { key: 'earningsYield', label: 'Earnings Yield', beginnerDesc: 'Pure profit percentage earned annually on your invested money (inverse of P/E).', proDesc: 'Earnings per share divided by share price (EPS / Price), expressed as a percentage.', valueKey: 'dividendYield', format: 'percent' }
    ]
  },
  {
    id: 'lemonade-math',
    title: 'Core Financials',
    beginnerTitle: 'Lemonade Stand Math',
    iconName: 'TrendingUp',
    metrics: [
      { key: 'revenue', label: 'Revenue (Top Line)', beginnerDesc: 'All cash put into the register before paying any bills.', proDesc: 'Total gross sales of goods or services generated over a specific accounting period.', valueKey: 'marketCap', format: 'compact' },
      { key: 'grossProfit', label: 'Gross Profit', beginnerDesc: 'Sales minus the direct cost of making the products.', proDesc: 'Revenue minus Cost of Goods Sold (COGS), representing direct manufacturing profit.', valueKey: 'marketCap', format: 'compact' },
      { key: 'operatingIncome', label: 'Operating Income (EBIT)', beginnerDesc: 'Profit left after paying store rent, wages, and operating bills.', proDesc: 'Earnings Before Interest and Taxes, reflecting core operational profitability.', valueKey: 'marketCap', format: 'compact' },
      { key: 'ebitda', label: 'EBITDA', beginnerDesc: 'Operating profit before paper-only value losses like depreciation.', proDesc: 'Earnings Before Interest, Taxes, Depreciation, and Amortization.', valueKey: 'marketCap', format: 'compact' },
      { key: 'netIncome', label: 'Net Income (Bottom Line)', beginnerDesc: 'Final pure profit left over after paying every single bill and tax.', proDesc: 'Total profit remaining after all expenses, interest, and taxes are deducted.', valueKey: 'marketCap', format: 'compact' },
      { key: 'eps', label: 'EPS (Earnings Per Share)', beginnerDesc: 'Pure profit divided evenly among all shares.', proDesc: 'Net income divided by total weighted average diluted shares outstanding.', valueKey: 'eps', format: 'currency' },
      { key: 'dilutedEps', label: 'Diluted EPS', beginnerDesc: 'Profit per share if bonus stock options and warrants count.', proDesc: 'EPS adjusted for all potential dilutive securities like stock options and convertible bonds.', valueKey: 'eps', format: 'currency' }
    ]
  },
  {
    id: 'profitability',
    title: 'Profitability & Efficiency',
    beginnerTitle: 'How Good Is the Business?',
    iconName: 'Award',
    metrics: [
      { key: 'grossMargin', label: 'Gross Margin', beginnerDesc: 'Cents kept per dollar of sales after making products.', proDesc: 'Gross profit expressed as a percentage of total revenue.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'operatingMargin', label: 'Operating Margin', beginnerDesc: 'Cents kept per dollar of sales after all store bills.', proDesc: 'Operating income divided by total revenue, measuring operational efficiency.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'netMargin', label: 'Net Profit Margin', beginnerDesc: 'Cents kept per dollar of sales as pure bottom-line profit.', proDesc: 'Net income expressed as a percentage of total revenue.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'roe', label: 'ROE (Return on Equity)', beginnerDesc: 'Profit generated using the owners\' pooled money.', proDesc: 'Net Income divided by Average Shareholders\' Equity.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'roa', label: 'ROA (Return on Assets)', beginnerDesc: 'Profit generated using all company equipment and property.', proDesc: 'Net Income divided by Total Assets.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'roic', label: 'ROIC (Return on Invested Capital)', beginnerDesc: 'Profit generated from all debt and equity money put to work.', proDesc: 'Net Operating Profit After Tax (NOPAT) divided by Total Invested Capital.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'assetTurnover', label: 'Asset Turnover', beginnerDesc: 'Customer sales generated per dollar of assets owned.', proDesc: 'Total revenue divided by total assets, measuring asset utilization speed.', valueKey: 'peRatio', format: 'ratio' },
      { key: 'inventoryTurnover', label: 'Inventory Turnover', beginnerDesc: 'How fast shelves sell out and need to be restocked.', proDesc: 'Cost of Goods Sold divided by average inventory, measuring supply chain speed.', valueKey: 'peRatio', format: 'ratio' }
    ]
  },
  {
    id: 'cash-flow',
    title: 'Cash Flows',
    beginnerTitle: 'Real Cash in the Bank',
    iconName: 'DollarSign',
    metrics: [
      { key: 'ocf', label: 'Operating Cash Flow (OCF)', beginnerDesc: 'Real cash physically flowing into the bank from daily sales.', proDesc: 'Cash generated from primary business operating activities.', valueKey: 'marketCap', format: 'compact' },
      { key: 'capex', label: 'CapEx', beginnerDesc: 'Cash spent on building factories and buying new equipment.', proDesc: 'Capital Expenditures spent on property, plant, and equipment (PP&E).', valueKey: 'marketCap', format: 'compact' },
      { key: 'fcf', label: 'Free Cash Flow (FCF)', beginnerDesc: 'Real leftover cash after paying all bills and equipment upkeep.', proDesc: 'Operating Cash Flow minus Capital Expenditures.', valueKey: 'marketCap', format: 'compact' },
      { key: 'fcfYield', label: 'FCF Yield', beginnerDesc: 'Leftover cash percentage generated compared to the stock price.', proDesc: 'Free Cash Flow per share divided by current share price.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'fcfConversion', label: 'FCF Conversion', beginnerDesc: 'How much of reported paper profit turns into real spendable cash.', proDesc: 'Free Cash Flow divided by Net Income expressed as a percentage.', valueKey: 'dividendYield', format: 'percent' }
    ]
  },
  {
    id: 'growth',
    title: 'Growth Indicators',
    beginnerTitle: 'Getting Bigger',
    iconName: 'TrendingUp',
    metrics: [
      { key: 'revGrowth', label: 'Revenue Growth', beginnerDesc: 'Yearly percentage jump in total customer sales.', proDesc: 'Year-over-year percentage increase in top-line revenue.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'epsGrowth', label: 'EPS Growth', beginnerDesc: 'Yearly percentage jump in profit per share.', proDesc: 'Year-over-year percentage increase in diluted earnings per share.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'ebitdaGrowth', label: 'EBITDA Growth', beginnerDesc: 'Yearly percentage jump in core operating profit.', proDesc: 'Year-over-year percentage increase in EBITDA.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'fcfGrowth', label: 'FCF Growth', beginnerDesc: 'Yearly percentage jump in real leftover cash.', proDesc: 'Year-over-year percentage increase in free cash flow generation.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'bookValueGrowth', label: 'Book Value Growth', beginnerDesc: 'Yearly percentage jump in total company net worth.', proDesc: 'Year-over-year percentage increase in shareholders equity.', valueKey: 'dividendYield', format: 'percent' }
    ]
  },
  {
    id: 'balance-sheet',
    title: 'Balance Sheet & Debt Health',
    beginnerTitle: 'Piggy Bank vs. IOUs',
    iconName: 'Shield',
    metrics: [
      { key: 'cash', label: 'Cash & Equivalents', beginnerDesc: 'Real liquid money sitting in corporate bank accounts.', proDesc: 'Total unencumbered cash and short-term liquid marketable securities.', valueKey: 'marketCap', format: 'compact' },
      { key: 'totalDebt', label: 'Total Debt', beginnerDesc: 'All borrowed money owed to banks and bondholders.', proDesc: 'Sum of short-term borrowings, long-term debt, and capital lease obligations.', valueKey: 'marketCap', format: 'compact' },
      { key: 'netDebt', label: 'Net Debt', beginnerDesc: 'Total debt minus cash in the bank.', proDesc: 'Total Debt minus Cash & Equivalents.', valueKey: 'marketCap', format: 'compact' },
      { key: 'bookValue', label: 'Book Value', beginnerDesc: 'Total net worth of everything owned minus all IOUs.', proDesc: 'Total assets minus total liabilities (Total Shareholders Equity).', valueKey: 'marketCap', format: 'compact' },
      { key: 'deRatio', label: 'Debt-to-Equity (D/E)', beginnerDesc: 'Borrowed bank money compared to owners\' contributed money.', proDesc: 'Total liabilities divided by total shareholders equity.', valueKey: 'peRatio', format: 'ratio' },
      { key: 'debtToAssets', label: 'Debt-to-Assets', beginnerDesc: 'Percentage of company assets financed through loans.', proDesc: 'Total debt divided by total assets.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'currentRatio', label: 'Current Ratio', beginnerDesc: 'Short-term cash and quick items vs. yearly bills coming due.', proDesc: 'Current assets divided by current liabilities.', valueKey: 'peRatio', format: 'ratio' },
      { key: 'quickRatio', label: 'Quick Ratio', beginnerDesc: 'Immediate cash and liquid items vs. yearly bills.', proDesc: '(Current Assets - Inventory) divided by Current Liabilities.', valueKey: 'peRatio', format: 'ratio' },
      { key: 'interestCoverage', label: 'Interest Coverage', beginnerDesc: 'How easily operating profits pay off loan interest.', proDesc: 'Operating Income (EBIT) divided by annual interest expenses.', valueKey: 'peRatio', format: 'ratio' },
      { key: 'workingCapital', label: 'Working Capital', beginnerDesc: 'Extra short-term cushion cash left after paying upcoming bills.', proDesc: 'Current assets minus current liabilities.', valueKey: 'marketCap', format: 'compact' }
    ]
  },
  {
    id: 'dividends',
    title: 'Dividends & Buybacks',
    beginnerTitle: 'Sharing the Profits',
    iconName: 'Gift',
    metrics: [
      { key: 'divPerShare', label: 'Dividend Per Share', beginnerDesc: 'Yearly cash gift paid directly per share owned.', proDesc: 'Total annual cash dividend distribution paid per common share.', valueKey: 'eps', format: 'currency' },
      { key: 'dividendYield', label: 'Dividend Yield', beginnerDesc: 'Yearly cash gift percentage paid relative to stock price.', proDesc: 'Annual dividend per share divided by current share price.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'payoutRatio', label: 'Payout Ratio', beginnerDesc: 'Percentage of corporate profits given away as cash gifts.', proDesc: 'Total dividends paid divided by net income.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'divGrowth', label: 'Dividend Growth Rate', beginnerDesc: 'How fast yearly cash gifts have grown over time.', proDesc: 'Compound annual growth rate of dividends over a 5-year period.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'buybackYield', label: 'Buyback Yield', beginnerDesc: 'Percentage of total shares the company buys back from the public.', proDesc: 'Net share repurchase amount divided by total market capitalization.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'shareholderYield', label: 'Shareholder Yield', beginnerDesc: 'Total cash gifts plus stock buybacks combined.', proDesc: 'Dividend Yield plus Buyback Yield.', valueKey: 'dividendYield', format: 'percent' }
    ]
  },
  {
    id: 'risk-momentum',
    title: 'Risk, Momentum & Ownership',
    beginnerTitle: 'Rollercoasters & Players',
    iconName: 'Activity',
    metrics: [
      { key: 'beta', label: 'Beta', beginnerDesc: 'How wild the stock swings compared to the wider stock market.', proDesc: 'Measure of price volatility relative to the S&P 500 benchmark.', valueKey: 'peRatio', format: 'ratio' },
      { key: 'alpha', label: 'Alpha', beginnerDesc: 'Extra points scored above expert market expectations.', proDesc: 'Excess risk-adjusted return relative to market benchmark index.', valueKey: 'peRatio', format: 'ratio' },
      { key: 'stdDev', label: 'Standard Deviation', beginnerDesc: 'How much the price bounces up and down historically.', proDesc: 'Statistical dispersion of historical daily returns over 1 year.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'sharpeRatio', label: 'Sharpe Ratio', beginnerDesc: 'Reward earned for taking on bumpy market risks.', proDesc: 'Risk-adjusted return metric relative to risk-free rate.', valueKey: 'peRatio', format: 'ratio' },
      { key: 'maxDrawdown', label: 'Max Drawdown', beginnerDesc: 'Biggest peak-to-valley price drop ever suffered.', proDesc: 'Maximum observed percentage loss from peak to trough.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'rsi', label: 'RSI (Relative Strength Index)', beginnerDesc: '0–100 score measuring extreme buyer hype or panic.', proDesc: 'Momentum oscillator measuring speed and magnitude of recent price changes.', valueKey: 'peRatio', format: 'ratio' },
      { key: 'sma50', label: '50-Day Moving Average', beginnerDesc: 'Average trading price over the last 50 days.', proDesc: 'Intermediate trendline representing average closing price over 50 sessions.', valueKey: 'price', format: 'currency' },
      { key: 'sma200', label: '200-Day Moving Average', beginnerDesc: 'Average trading price over the last 200 days.', proDesc: 'Long-term baseline trendline representing average closing price over 200 sessions.', valueKey: 'price', format: 'currency' },
      { key: 'shortFloat', label: 'Short Float', beginnerDesc: 'Percentage of public shares being bet against for a price drop.', proDesc: 'Percentage of floating shares currently sold short by bears.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'institutionalOwnership', label: 'Institutional Ownership', beginnerDesc: 'Percentage owned by giant Wall Street banks and mutual funds.', proDesc: 'Percentage of total shares held by institutional investment managers.', valueKey: 'dividendYield', format: 'percent' },
      { key: 'insiderOwnership', label: 'Insider Ownership', beginnerDesc: 'Percentage owned by company founders, bosses, and workers.', proDesc: 'Percentage of shares held by executive management and board members.', valueKey: 'dividendYield', format: 'percent' }
    ]
  }
];
