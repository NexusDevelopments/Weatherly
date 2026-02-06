import { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import CurrentWeather from './components/CurrentWeather';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import Alerts from './components/Alerts';
import RadarPage from './components/RadarPage';
import { mockWeatherData } from './utils/mockData';
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('weather');

  const handleMenuClick = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <div className="app">
      <Header onMenuClick={handleMenuClick} isMenuOpen={sidebarOpen} />
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />
      
      <main className="main-content">
        <div className="content-container">
          {activeTab === 'weather' && (
            <>
              <Alerts alerts={mockWeatherData.alerts} />
              <CurrentWeather data={mockWeatherData} />
              <HourlyForecast hourly={mockWeatherData.hourly} />
              <DailyForecast daily={mockWeatherData.daily} />
            </>
          )}
          
          {activeTab === 'details' && (
            <div className="details-page">
              <h2>Detailed Weather Information</h2>
              <div className="details-grid">
                <div className="detail-box">
                  <h3>Temperature</h3>
                  <p>Current: {mockWeatherData.current.temp}°F</p>
                  <p>Feels Like: {mockWeatherData.current.feelsLike}°F</p>
                  <p>Dew Point: {mockWeatherData.current.dewpoint}°F</p>
                </div>
                <div className="detail-box">
                  <h3>Wind</h3>
                  <p>Speed: {mockWeatherData.current.windSpeed} mph</p>
                  <p>Direction: {mockWeatherData.current.windDirection}</p>
                </div>
                <div className="detail-box">
                  <h3>Moisture</h3>
                  <p>Humidity: {mockWeatherData.current.humidity}%</p>
                  <p>Cloud Cover: {mockWeatherData.current.cloudCover}%</p>
                </div>
                <div className="detail-box">
                  <h3>Atmospheric</h3>
                  <p>Pressure: {mockWeatherData.current.pressure} mb</p>
                  <p>Visibility: {mockWeatherData.current.visibility} mi</p>
                  <p>UV Index: {mockWeatherData.current.uv}</p>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'visibility' && (
            <div className="visibility-page">
              <h2>Visibility Map</h2>
              <div className="map-placeholder">
                <p>Interactive visibility map coming soon</p>
              </div>
            </div>
          )}
          
          {activeTab === 'radar' && <RadarPage />}
          
          {activeTab === 'settings' && (
            <div className="settings-page">
              <h2>Settings</h2>
              <div className="settings-group">
                <h3>Temperature Unit</h3>
                <div className="setting-option">
                  <input type="radio" id="fahrenheit" name="temp" defaultChecked />
                  <label htmlFor="fahrenheit">Fahrenheit (°F)</label>
                </div>
                <div className="setting-option">
                  <input type="radio" id="celsius" name="temp" />
                  <label htmlFor="celsius">Celsius (°C)</label>
                </div>
              </div>
              <div className="settings-group">
                <h3>Wind Speed Unit</h3>
                <div className="setting-option">
                  <input type="radio" id="mph" name="wind" defaultChecked />
                  <label htmlFor="mph">Miles Per Hour (mph)</label>
                </div>
                <div className="setting-option">
                  <input type="radio" id="kmh" name="wind" />
                  <label htmlFor="kmh">Kilometers Per Hour (kmh)</label>
                </div>
              </div>
              <div className="settings-group">
                <h3>Notifications</h3>
                <div className="setting-option">
                  <input type="checkbox" id="alerts" defaultChecked />
                  <label htmlFor="alerts">Weather Alerts</label>
                </div>
                <div className="setting-option">
                  <input type="checkbox" id="hourly" defaultChecked />
                  <label htmlFor="hourly">Hourly Updates</label>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'about' && (
            <div className="about-page">
              <h2>About Westherly</h2>
              <div className="about-content">
                <p>
                  Westherly is a modern weather forecasting application designed to provide you with accurate, 
                  detailed weather information in a beautiful and intuitive interface.
                </p>
                <h3>Features</h3>
                <ul>
                  <li>Real-time current weather conditions</li>
                  <li>Hourly forecast for the next 8 hours</li>
                  <li>10-day extended forecast</li>
                  <li>Advanced weather radar</li>
                  <li>Severe weather alerts</li>
                  <li>Detailed atmospheric data</li>
                  <li>Customizable units and preferences</li>
                </ul>
                <h3>Version</h3>
                <p>Westherly v0.1.0</p>
                <h3>Support</h3>
                <p>For support and feature requests, visit our website or contact our support team.</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
