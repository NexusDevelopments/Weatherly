import React from 'react';
import { HourlyForecast as HourlyForecastType, getWeatherIcon } from '../utils/mockData';
import './HourlyForecast.css';

interface HourlyForecastProps {
  hourly: HourlyForecastType[];
}

const HourlyForecast: React.FC<HourlyForecastProps> = ({ hourly }) => {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = React.useState(false);

  React.useEffect(() => {
    const element = scrollRef.current;
    if (element) {
      setCanScroll(element.scrollWidth > element.clientWidth);
    }
  }, []);

  return (
    <div className="hourly-forecast">
      <h3 className="forecast-title">Hourly Forecast</h3>
      <div className="hourly-container">
        <div className="hourly-scroll" ref={scrollRef}>
          {hourly.map((hour, index) => (
            <div key={index} className="hourly-card">
              <div className="hour-time">{hour.time}</div>
              <div className="hour-icon">{getWeatherIcon(hour.icon)}</div>
              <div className="hour-temp">{hour.temp}°</div>
              <div className="hour-condition">{hour.condition}</div>
              {hour.precipitation > 0 && (
                <div className="hour-precip">💧 {hour.precipitation}%</div>
              )}
              <div className="hour-wind">💨 {hour.windSpeed} mph</div>
            </div>
          ))}
        </div>
        {canScroll && (
          <div className="scroll-indicator">
            <span>→</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default HourlyForecast;
