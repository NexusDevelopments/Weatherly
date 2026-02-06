import React from 'react';
import { AlertTriangle, AlertCircle, Info, X } from 'lucide-react';
import { WeatherAlert } from '../utils/mockData';
import './Alerts.css';

interface AlertsProps {
  alerts: WeatherAlert[];
}

const Alerts: React.FC<AlertsProps> = ({ alerts }) => {
  const [dismissedIds, setDismissedIds] = React.useState<string[]>([]);

  if (alerts.length === 0) {
    return null;
  }

  const visibleAlerts = alerts.filter(a => !dismissedIds.includes(a.id));

  if (visibleAlerts.length === 0) {
    return null;
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle size={20} />;
      case 'watch':
        return <AlertCircle size={20} />;
      default:
        return <Info size={20} />;
    }
  };

  return (
    <div className="alerts-container">
      {visibleAlerts.map((alert) => (
        <div key={alert.id} className={`alert alert-${alert.type}`}>
          <div className="alert-icon">
            {getIcon(alert.type)}
          </div>
          <div className="alert-content">
            <h4 className="alert-title">{alert.title}</h4>
            <p className="alert-description">{alert.description}</p>
            <span className={`alert-severity severity-${alert.severity}`}>
              {alert.severity.toUpperCase()}
            </span>
          </div>
          <button
            className="alert-close"
            onClick={() => setDismissedIds([...dismissedIds, alert.id])}
            aria-label="Dismiss alert"
          >
            <X size={18} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default Alerts;
