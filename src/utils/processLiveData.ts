import { LiveTradingData, ProcessedTickerData, Contributor } from '../types';

/**
 * Parses a Range string (e.g., "$1,001 - $15,000") and returns the midpoint
 * Falls back to parsing Amount if Range is not available
 * @param rangeString - The range string from the API
 * @param amount - The Amount field as fallback
 * @returns The midpoint value as a number, or 0 if parsing fails
 */
function parseLiveTradeSize(rangeString: string | null | undefined, amount: number | string | null | undefined): number {
  // Prefer Range field if available
  if (rangeString && typeof rangeString === 'string' && rangeString.trim() !== '') {
    // Remove dollar signs and commas, then split by dash
    const cleaned = rangeString.replace(/[$,\s]/g, '');
    const parts = cleaned.split('-');

    if (parts.length === 2) {
      const min = parseFloat(parts[0]);
      const max = parseFloat(parts[1]);
      if (!isNaN(min) && !isNaN(max)) {
        // Return midpoint of the range
        return (min + max) / 2;
      }
    }

    // Try to parse as a single number
    const singleValue = parseFloat(cleaned);
    if (!isNaN(singleValue)) {
      return singleValue;
    }
  }

  // Fallback to Amount field
  if (amount !== null && amount !== undefined) {
    if (typeof amount === 'string') {
      const parsed = parseFloat(amount);
      if (!isNaN(parsed)) {
        return parsed;
      }
    } else if (typeof amount === 'number') {
      return amount;
    }
  }

  return 0;
}

/**
 * Processes raw live congressional trading data and groups by ticker
 * @param data - Array of live congressional trading records
 * @param filterDate - Optional date string (YYYY-MM-DD) to filter trades after this date
 * @returns Object with positive and negative ticker data arrays
 */
export function processLiveTradingData(
  data: LiveTradingData[],
  filterDate?: string | null
): {
  positiveData: ProcessedTickerData[];
  negativeData: ProcessedTickerData[];
} {
  // Filter out records with null or empty tickers
  let validData = data.filter((item) => item.Ticker && item.Ticker.trim() !== '');
  
  // Apply date filter if provided
  if (filterDate) {
    const filterDateObj = new Date(filterDate);
    validData = validData.filter((item) => {
      const tradeDate = new Date(item.TransactionDate);
      return tradeDate >= filterDateObj;
    });
  }

  // Group by ticker
  const tickerMap = new Map<string, {
    totalAmount: number;
    earliestDate: string;
    contributors: Map<string, Contributor>;
  }>();

  validData.forEach((item) => {
    const ticker = item.Ticker;
    const tradeAmount = parseLiveTradeSize(item.Range, item.Amount);
    const transactionType = item.Transaction.toLowerCase();
    const isPurchase = transactionType.includes('purchase') || transactionType.includes('buy');
    const isSale = transactionType.includes('sale') || transactionType.includes('sell');

    if (!tickerMap.has(ticker)) {
      tickerMap.set(ticker, {
        totalAmount: 0,
        earliestDate: item.TransactionDate,
        contributors: new Map(),
      });
    }

    const tickerData = tickerMap.get(ticker)!;

    // Update total amount (purchases add, sales subtract)
    if (isPurchase) {
      tickerData.totalAmount += tradeAmount;
    } else if (isSale) {
      tickerData.totalAmount -= tradeAmount;
    }

    // Update earliest date
    if (new Date(item.TransactionDate) < new Date(tickerData.earliestDate)) {
      tickerData.earliestDate = item.TransactionDate;
    }

    // Add contributor and track their transactions
    const contributorKey = item.Representative;
    if (!tickerData.contributors.has(contributorKey)) {
      tickerData.contributors.set(contributorKey, {
        name: item.Representative,
        amount: 0,
        transaction: item.Transaction,
        tradedDate: item.TransactionDate,
        hasPurchase: false,
        hasSale: false,
      });
    }

    const contributor = tickerData.contributors.get(contributorKey)!;
    // Track the earliest trade date for this contributor
    if (new Date(item.TransactionDate) < new Date(contributor.tradedDate)) {
      contributor.tradedDate = item.TransactionDate;
    }
    
    // Update contributor amounts and track transaction types
    if (isPurchase) {
      contributor.amount += tradeAmount;
      contributor.hasPurchase = true;
      contributor.transaction = 'Purchase';
    } else if (isSale) {
      contributor.amount -= tradeAmount;
      contributor.hasSale = true;
      contributor.transaction = 'Sale';
    }
  });

  // Convert to arrays and separate positive/negative
  const positiveData: ProcessedTickerData[] = [];
  const negativeData: ProcessedTickerData[] = [];

  tickerMap.forEach((data, ticker) => {
    const contributors = Array.from(data.contributors.values());
    
    let filteredContributors: Contributor[];
    let participantCount: number;

    if (data.totalAmount > 0) {
      // Filter to only include purchasers for positive data
      filteredContributors = contributors.filter((c) => c.hasPurchase);
      participantCount = filteredContributors.length;
    } else if (data.totalAmount < 0) {
      // Filter to only include sellers for negative data
      filteredContributors = contributors.filter((c) => c.hasSale);
      participantCount = filteredContributors.length;
    } else {
      // Skip tickers with zero net position
      return;
    }

    const processedTicker: ProcessedTickerData = {
      ticker,
      totalAmount: data.totalAmount,
      earliestDate: data.earliestDate,
      contributors: filteredContributors,
      participantCount,
    };

    if (data.totalAmount > 0) {
      positiveData.push(processedTicker);
    } else {
      negativeData.push(processedTicker);
    }
  });

  // Sort by absolute amount (descending)
  positiveData.sort((a, b) => Math.abs(b.totalAmount) - Math.abs(a.totalAmount));
  negativeData.sort((a, b) => Math.abs(b.totalAmount) - Math.abs(a.totalAmount));

  return { positiveData, negativeData };
}

