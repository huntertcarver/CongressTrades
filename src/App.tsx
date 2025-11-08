import React from 'react';
import { TradingProvider } from './context/TradingContext';
import Header from './components/Header';
import BulkPage from './components/BulkPage';
import LivePage from './components/LivePage';
import { useTradingData } from './context/TradingContext';
import './App.css';

const AppContent: React.FC = () => {
  const { dataType } = useTradingData();

  return (
    <>
      <Header />
      {dataType === 'bulk' ? <BulkPage /> : <LivePage />}
    </>
  );
};

function App() {
  return (
    <TradingProvider>
      <AppContent />
    </TradingProvider>
  );
}

export default App;

