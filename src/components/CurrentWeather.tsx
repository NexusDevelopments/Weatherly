import React from 'react';
import { Wind, Droplets, Eye, Gauge, CloudDrizzle, Lightbulb } from 'lucide-react';
import { WeatherData, getWeatherIcon } from '../utils/mockData';
import './CurrentWeather.css';

interface CurrentWeatherProps {
  data: WeatherData;
}

const CurrentWeather: React.FC<CurrentWeatherProps> = ({ data }) => {
  const { current, location } = data;

  return (
    <div className="current-weather">
      <div className="current-main">
        <div className="location-info">
          <h2 className="location-name">
            {location.city}, <span className="state">{location.state}</span>
          </h2>
          <p className="location-country">{location.country}</p>
        </div>

        <div className="temperature-display">
          <div className="weather-icon">{getWeatherIcon(current.icon)}</div>
          <div className="temp-group">
            <span className="current-temp">{current.temp}°</span>
            <span className="temp-unit">F</span>
          </div>
        </div>

        <div className="weather-description">
          <p className="condition">{current.condition}</p>
          <p className="feels-like">Feels like {current.feelsLike}° • {current.cloudCover}% cloudy</p>
        </div>
      </div>

      <div className="current-details">
        <div className="detail-card">
          <div className="detail-header">
            <Droplets size={20} />
            <span>Humidity</span>
          </div>
          <div className="detail-value">{current.humidity}%</div>
        </div>

        <div className="detail-card">
          <div className="detail-header">
            <Wind size={20} />
            <span>Wind</span>
          </div>
          <div className="detail-value">{current.windSpeed} mph {current.windDirection}</div>
        </div>

        <div className="detail-card">
          <div className="detail-header">
            <Eye size={20} />
            <span>Visibility</span>
          </div>
          <div className="detail-value">{current.visibility} mi</div>
        </div>

        <div className="detail-card">
          <div className="detail-header">
            <Gauge size={20} />
            <span>Pressure</span>
          </div>
          <div className="detail-value">{current.pressure} mb</div>
        </div>

        <div className="detail-card">
          <div className="detail-header">
            <CloudDrizzle size={20} />
            <span>Dew Point</span>
          </div>
          <div className="detail-value">{current.dewpoint}°F</div>
        </div>

        <div className="detail-card">
          <div className="detail-header">
            <Lightbulb size={20} />
            <span>UV Index</span>
          </div>
          <div className={`detail-value uv-${Math.min(current.uv, 11)}`}>{current.uv}</div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
