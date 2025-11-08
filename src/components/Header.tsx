import React from 'react';
import { useTradingData } from '../context/TradingContext';
import './Header.css';

const Header: React.FC = () => {
  const { dataType, setDataType, showParticipantCount, setShowParticipantCount } = useTradingData();

  return (
    <header className="app-header">
      <div className="header-content">
        <h1 className="header-title">Congress Trading Dashboard</h1>
        <div className="header-controls">
          <div className="toggle-container">
            <label className="toggle-label">
              <span className="toggle-text">Show by Participant Count</span>
              <input
                type="checkbox"
                className="toggle-switch"
                checked={showParticipantCount}
                onChange={(e) => setShowParticipantCount(e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
          <nav className="header-nav">
            <button
              className={`nav-button ${dataType === 'bulk' ? 'active' : ''}`}
              onClick={() => setDataType('bulk')}
            >
              Bulk
            </button>
            <button
              className={`nav-button ${dataType === 'live' ? 'active' : ''}`}
              onClick={() => setDataType('live')}
            >
              Live
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;

