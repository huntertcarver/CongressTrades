import React from 'react';
import { useTradingData } from '../context/TradingContext';
import PieChart from './PieChart';
import './LivePage.css';

const LivePage: React.FC = () => {
  const { loading, error, positiveData, negativeData, refetchLive, filterDate, setFilterDate, showParticipantCount } = useTradingData();

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilterDate(e.target.value || null);
  };

  const clearDateFilter = () => {
    setFilterDate(null);
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading live congressional trading data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="error-container">
          <h2>Error Loading Data</h2>
          <p>{error}</p>
          <button onClick={refetchLive} className="retry-button">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="live-header">
        <h2>Live Congressional Trading Data</h2>
        <div className="live-controls">
          <div className="date-filter-group">
            <label htmlFor="liveFilterDate">Filter by Date (After):</label>
            <div className="date-input-wrapper">
              <input
                type="date"
                id="liveFilterDate"
                value={filterDate || ''}
                onChange={handleDateChange}
                className="date-input"
              />
              {filterDate && (
                <button
                  type="button"
                  onClick={clearDateFilter}
                  className="clear-date-button"
                  title="Clear date filter"
                >
                  ×
                </button>
              )}
            </div>
          </div>
          <button onClick={refetchLive} className="refresh-button">
            Refresh Data
          </button>
        </div>
      </div>

      <div className="charts-container">
        {positiveData.length > 0 && (
          <div className="chart-wrapper">
            <PieChart
              data={positiveData}
              title="Positive Net Positions"
              isPositive={true}
              showParticipantCount={showParticipantCount}
            />
          </div>
        )}

        {negativeData.length > 0 && (
          <div className="chart-wrapper">
            <PieChart
              data={negativeData}
              title="Negative Net Positions"
              isPositive={false}
              showParticipantCount={showParticipantCount}
            />
          </div>
        )}

        {positiveData.length === 0 && negativeData.length === 0 && (
          <div className="no-data-container">
            <p>No live trading data available.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LivePage;

