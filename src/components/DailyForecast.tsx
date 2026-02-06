import React from 'react';
import { DailyForecast as DailyForecastType, getWeatherIcon } from '../utils/mockData';
import './DailyForecast.css';

interface DailyForecastProps {
  daily: DailyForecastType[];
}

const DailyForecast: React.FC<DailyForecastProps> = ({ daily }) => {
  return (
    <div className="daily-forecast">
      <h3 className="forecast-title">10-Day Forecast</h3>
      <div className="daily-grid">
        {daily.map((day, index) => (
          <div key={index} className="daily-card">
            <div className="day-header">
              <h4 className="day-name">{day.date}</h4>
            </div>
            <div className="day-icon">{getWeatherIcon(day.icon)}</div>
            <div className="day-temps">
              <span className="temp-high">{day.high}°</span>
              <span className="temp-low">{day.low}°</span>
            </div>
            <p className="day-condition">{day.condition}</p>
            <div className="day-metrics">
              {day.precipitation > 0 && (
                <div className="metric">
                  <span className="metric-label">💧</span>
                  <span className="metric-value">{day.precipitation}%</span>
                </div>
              )}
              <div className="metric">
                <span className="metric-label">💨</span>
                <span className="metric-value">{day.windSpeed} mph</span>
              </div>
              <div className="metric">
                <span className="metric-label">💧</span>
                <span className="metric-value">{day.humidity}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyForecast;
