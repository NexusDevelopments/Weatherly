import React from 'react';
import { Cloud, Droplets, Eye, Radar, Settings, Info } from 'lucide-react';
import './Sidebar.css';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, activeTab, onTabChange }) => {
  const navItems = [
    { id: 'weather', label: 'Weather', icon: Cloud },
    { id: 'details', label: 'Details', icon: Droplets },
    { id: 'visibility', label: 'Visibility', icon: Eye },
    { id: 'radar', label: 'Radar', icon: Radar },
  ];

  const settingsItems = [
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'about', label: 'About', icon: Info },
  ];

  const handleTabChange = (tab: string) => {
    onTabChange(tab);
    onClose();
  };

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <nav className="sidebar-nav">
          <div className="nav-section">
            <h3 className="nav-label">Main</h3>
            <ul className="nav-list">
              {navItems.map(({ id, label, icon: Icon }) => (
                <li key={id}>
                  <button
                    className={`nav-item ${activeTab === id ? 'active' : ''}`}
                    onClick={() => handleTabChange(id)}
                  >
                    <Icon size={20} />
                    <span>{label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="nav-section">
            <h3 className="nav-label">More</h3>
            <ul className="nav-list">
              {settingsItems.map(({ id, label, icon: Icon }) => (
                <li key={id}>
                  <button
                    className={`nav-item ${activeTab === id ? 'active' : ''}`}
                    onClick={() => handleTabChange(id)}
                  >
                    <Icon size={20} />
                    <span>{label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="sidebar-footer">
          <p className="footer-text">© 2026 Westherly. All rights reserved.</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
