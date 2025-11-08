import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CongressTradingData, LiveTradingData, ProcessedTickerData } from '../types';
import { fetchCongressTradingData } from '../services/quiverApi';
import { fetchLiveTradingData } from '../services/liveApi';
import { processTradingData } from '../utils/processTradingData';
import { processLiveTradingData } from '../utils/processLiveData';

type DataType = 'bulk' | 'live';

interface TradingContextType {
  dataType: DataType;
  setDataType: (type: DataType) => void;
  loading: boolean;
  error: string | null;
  positiveData: ProcessedTickerData[];
  negativeData: ProcessedTickerData[];
  rawData: CongressTradingData[] | LiveTradingData[];
  filterDate: string | null;
  setFilterDate: (date: string | null) => void;
  showParticipantCount: boolean;
  setShowParticipantCount: (show: boolean) => void;
  refetchBulk: (page?: number, pageSize?: number) => Promise<void>;
  refetchLive: () => Promise<void>;
}

const TradingContext = createContext<TradingContextType | undefined>(undefined);

export const useTradingData = () => {
  const context = useContext(TradingContext);
  if (!context) {
    throw new Error('useTradingData must be used within a TradingProvider');
  }
  return context;
};

interface TradingProviderProps {
  children: ReactNode;
}

export const TradingProvider: React.FC<TradingProviderProps> = ({ children }) => {
  const [dataType, setDataType] = useState<DataType>('bulk');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [rawData, setRawData] = useState<CongressTradingData[] | LiveTradingData[]>([]);
  const [positiveData, setPositiveData] = useState<ProcessedTickerData[]>([]);
  const [negativeData, setNegativeData] = useState<ProcessedTickerData[]>([]);
  const [filterDate, setFilterDate] = useState<string | null>(null);
  const [showParticipantCount, setShowParticipantCount] = useState<boolean>(false);

  const fetchBulkData = async (page: number = 1, pageSize: number = 100) => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchCongressTradingData(page, pageSize);
      setRawData(data);
      
      const processed = processTradingData(data as CongressTradingData[], filterDate);
      
      // Sort based on toggle state
      if (showParticipantCount) {
        processed.positiveData.sort((a, b) => b.participantCount - a.participantCount);
        processed.negativeData.sort((a, b) => b.participantCount - a.participantCount);
      } else {
        processed.positiveData.sort((a, b) => Math.abs(b.totalAmount) - Math.abs(a.totalAmount));
        processed.negativeData.sort((a, b) => Math.abs(b.totalAmount) - Math.abs(a.totalAmount));
      }
      
      setPositiveData(processed.positiveData);
      setNegativeData(processed.negativeData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      setRawData([]);
      setPositiveData([]);
      setNegativeData([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchLiveData = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchLiveTradingData();
      setRawData(data);
      
      const processed = processLiveTradingData(data, filterDate);
      
      // Sort based on toggle state
      if (showParticipantCount) {
        processed.positiveData.sort((a, b) => b.participantCount - a.participantCount);
        processed.negativeData.sort((a, b) => b.participantCount - a.participantCount);
      } else {
        processed.positiveData.sort((a, b) => Math.abs(b.totalAmount) - Math.abs(a.totalAmount));
        processed.negativeData.sort((a, b) => Math.abs(b.totalAmount) - Math.abs(a.totalAmount));
      }
      
      setPositiveData(processed.positiveData);
      setNegativeData(processed.negativeData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      setRawData([]);
      setPositiveData([]);
      setNegativeData([]);
    } finally {
      setLoading(false);
    }
  };

  // Reprocess data when filterDate or showParticipantCount changes
  React.useEffect(() => {
    if (rawData.length > 0) {
      let processed;
      if (dataType === 'bulk') {
        processed = processTradingData(rawData as CongressTradingData[], filterDate);
      } else {
        processed = processLiveTradingData(rawData as LiveTradingData[], filterDate);
      }
      
      // Sort based on toggle state
      if (showParticipantCount) {
        processed.positiveData.sort((a, b) => b.participantCount - a.participantCount);
        processed.negativeData.sort((a, b) => b.participantCount - a.participantCount);
      } else {
        processed.positiveData.sort((a, b) => Math.abs(b.totalAmount) - Math.abs(a.totalAmount));
        processed.negativeData.sort((a, b) => Math.abs(b.totalAmount) - Math.abs(a.totalAmount));
      }
      
      setPositiveData(processed.positiveData);
      setNegativeData(processed.negativeData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterDate, showParticipantCount]);

  // Fetch data when dataType changes
  React.useEffect(() => {
    if (dataType === 'bulk') {
      fetchBulkData();
    } else {
      fetchLiveData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataType]);

  return (
    <TradingContext.Provider
      value={{
        dataType,
        setDataType,
        loading,
        error,
        positiveData,
        negativeData,
        rawData,
        filterDate,
        setFilterDate,
        showParticipantCount,
        setShowParticipantCount,
        refetchBulk: fetchBulkData,
        refetchLive: fetchLiveData,
      }}
    >
      {children}
    </TradingContext.Provider>
  );
};
