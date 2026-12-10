export default interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  marketCap: string;
  peRatio: number;
  eps: number;
  dividendYield: string;
  high52: number;
  low52: number;
  volume: string;
  lastUpdated: string;
  // Deep Financials
  balanceSheet: {
    totalAssets: string;
    totalLiabilities: string;
    cashAndEquivalents: string;
    totalDebt: string;
  };
  incomeStatement: {
    revenue: string;
    netIncome: string;
    operatingIncome: string;
    grossProfit: string;
  };
  cashFlow: {
    operatingCashFlow: string;
    freeCashFlow: string;
    capitalExpenditures: string;
  };
  analystRating: string;
  bullCase: string;
  bearCase: string;
}
