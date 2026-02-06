import React from 'react';
import './RadarPage.css';

const RadarPage: React.FC = () => {
  return (
    <div className="radar-page">
      <div className="radar-container">
        <h2 className="page-title">Weather Radar</h2>
        <div className="radar-placeholder">
          <div className="radar-grid">
            <div className="radar-circle"></div>
            <div className="radar-circle"></div>
            <div className="radar-circle"></div>
            <div className="radar-cross"></div>
          </div>
          <div className="radar-sweep"></div>
          <p className="placeholder-text">Interactive weather radar coming soon</p>
        </div>
        <div className="radar-legend">
          <div className="legend-item">
            <span className="legend-color" style={{ background: '#00cc00' }}></span>
            <span>Light Rain</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ background: '#ffff00' }}></span>
            <span>Moderate Rain</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ background: '#ff6600' }}></span>
            <span>Heavy Rain</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ background: '#ff0000' }}></span>
            <span>Severe</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RadarPage;
