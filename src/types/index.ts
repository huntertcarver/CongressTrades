export interface CongressTradingData {
  Ticker: string | null;
  TickerType: string;
  Company: string;
  Traded: string;
  Transaction: string;
  Trade_Size_USD: string;
  Status: string;
  Subholding: string | null;
  Description: string;
  Name: string;
  BioGuideID?: string;
  Filed: string;
  Party: string;
  District: string | null;
  Chamber: string;
  Comments: string | null;
  Quiver_Upload_Time?: string;
  excess_return: string | null;
  State: string;
  last_modified: string | null;
}

export interface Contributor {
  name: string;
  amount: number;
  transaction: string;
  tradedDate: string;
  hasPurchase: boolean;
  hasSale: boolean;
}

export interface ProcessedTickerData {
  ticker: string;
  totalAmount: number;
  earliestDate: string;
  contributors: Contributor[];
  participantCount: number; // Number of unique participants
}

// Live API types
export interface LiveTradingData {
  Representative: string;
  ReportDate: string;
  TransactionDate: string;
  Ticker: string;
  Transaction: string;
  Range: string;
  District: string;
  House: string;
  Amount: number | string; // Can be number or string like "1001.0"
  Party: string;
  TickerType: string;
  Description: string | null;
  ExcessReturn: number;
  PriceChange: number;
  SPYChange: number;
  last_modified: string | null;
}

