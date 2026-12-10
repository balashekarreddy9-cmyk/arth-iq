export interface FinancialStatementRow {
  label: string;
  values: string[];
}

export interface FinancialStatement {
  years: string[];
  rows: FinancialStatementRow[];
}

export interface StockData {
  ticker: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  currency: string;
  marketCap: string;
  peRatio: number;
  eps: number;
  dividendYield: number;
  high52: number;
  low52: number;
  volume: string;
  avgVolume: string;
  beta: number;
  lastUpdated: string;
  bullThesis: string[];
  bearThesis: string[];
  riskFlags: string[];
  balanceSheet: FinancialStatement;
  incomeStatement: FinancialStatement;
  cashFlow: FinancialStatement;
}
