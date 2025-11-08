import React, { useState } from 'react';
import { useTradingData } from '../context/TradingContext';
import PieChart from './PieChart';
import './BulkPage.css';

const BulkPage: React.FC = () => {
  const { loading, error, positiveData, negativeData, refetchBulk, filterDate, setFilterDate, showParticipantCount } = useTradingData();
  const [page, setPage] = useState<string>('1');
  const [pageSize, setPageSize] = useState<string>('100');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pageNum = parseInt(page) || 1;
    const pageSizeNum = parseInt(pageSize) || 100;
    refetchBulk(pageNum, pageSizeNum);
  };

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
          <p>Loading congressional trading data...</p>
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
          <button onClick={() => refetchBulk(parseInt(page) || 1, parseInt(pageSize) || 100)} className="retry-button">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="form-container">
        <form onSubmit={handleSubmit} className="bulk-form">
          <div className="form-group">
            <label htmlFor="page">Page:</label>
            <input
              type="number"
              id="page"
              value={page}
              onChange={(e) => setPage(e.target.value)}
              min="1"
              placeholder="1"
            />
          </div>
          <div className="form-group">
            <label htmlFor="pageSize">Page Size:</label>
            <input
              type="number"
              id="pageSize"
              value={pageSize}
              onChange={(e) => setPageSize(e.target.value)}
              min="1"
              max="1000"
              placeholder="100"
            />
          </div>
          <div className="form-group">
            <label htmlFor="filterDate">Filter by Date (After):</label>
            <div className="date-input-wrapper">
              <input
                type="date"
                id="filterDate"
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
          <button type="submit" className="submit-button">
            Refresh Data
          </button>
        </form>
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
            <p>No trading data available.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BulkPage;

