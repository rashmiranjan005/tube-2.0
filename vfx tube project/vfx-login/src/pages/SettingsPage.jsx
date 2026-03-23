import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, Sun, Moon, Monitor, Volume2, Bell, User, ChevronLeft, Save, ChevronDown } from 'lucide-react';
import './SettingsPage.css';

const SettingsPage = () => {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({
    theme: 'system',
    playbackSpeed: '1.0',
    videoQuality: 'auto',
    autoplay: true,
    notifications: true,
    accountNotifications: true
  });
  const [expanded, setExpanded] = useState({});

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = () => {
    try {
      const saved = localStorage.getItem('appSettings');
      if (saved) {
        setSettings(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
    }
  };

  const saveSettings = (newSettings) => {
    setSettings(newSettings);
    localStorage.setItem('appSettings', JSON.stringify(newSettings));
  };

  const updateSetting = (key, value) => {
    const newSettings = { ...settings, [key]: value };
    saveSettings(newSettings);
  };

  const toggleSection = (section) => {
    setExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const themes = [
    { value: 'system', label: 'System Default', icon: Monitor },
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon }
  ];

  return (
    <div className="settings-page">
      <div className="settings-header">
        <button className="back-btn" onClick={() => navigate('/magic')}>
          <ChevronLeft size={24} /> Back
        </button>
        <div className="header-title">
          <Settings size={28} />
          <h1>Settings</h1>
        </div>
        <button className="save-btn" onClick={() => alert('Settings saved!')}>
          <Save size={20} /> Save
        </button>
      </div>

      <div className="settings-grid">
        {/* Appearance Section */}
        <div className="settings-section">
          <div className="section-header" onClick={() => toggleSection('appearance')}>
            <Sun size={24} />
            <h2>Appearance</h2>
            <ChevronDown size={20} className={`chevron ${expanded.appearance ? 'rotated' : ''}`} />
          </div>
          {expanded.appearance !== false && (
            <div className="section-content">
              <div className="setting-item">
                <label>Theme</label>
                <div className="theme-selector">
                  {themes.map(theme => (
                    <button
                      key={theme.value}
                      className={`theme-btn ${settings.theme === theme.value ? 'active' : ''}`}
                      onClick={() => updateSetting('theme', theme.value)}
                      title={theme.label}
                    >
                      <theme.icon size={20} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Playback Section */}
        <div className="settings-section">
          <div className="section-header" onClick={() => toggleSection('playback')}>
            <Monitor size={24} />
            <h2>Playback</h2>
            <ChevronDown size={20} className={`chevron ${expanded.playback ? 'rotated' : ''}`} />
          </div>
          {expanded.playback !== false && (
            <div className="section-content">
              <div className="setting-item">
                <label>Playback Speed</label>
                <select 
                  value={settings.playbackSpeed} 
                  onChange={(e) => updateSetting('playbackSpeed', e.target.value)}
                  className="select-input"
                >
                  <option value="0.5">0.5x</option>
                  <option value="0.75">0.75x</option>
                  <option value="1.0">Normal</option>
                  <option value="1.25">1.25x</option>
                  <option value="1.5">1.5x</option>
                  <option value="2.0">2.0x</option>
                </select>
              </div>
              <div className="setting-item">
                <label>Video Quality</label>
                <select 
                  value={settings.videoQuality} 
                  onChange={(e) => updateSetting('videoQuality', e.target.value)}
                  className="select-input"
                >
                  <option value="auto">Auto</option>
                  <option value="360p">360p</option>
                  <option value="480p">480p</option>
                  <option value="720p">720p</option>
                  <option value="1080p">1080p</option>
                </select>
              </div>
              <div className="toggle-item">
                <label>Autoplay Next</label>
                <button 
                  className={`toggle-btn ${settings.autoplay ? 'active' : ''}`}
                  onClick={() => updateSetting('autoplay', !settings.autoplay)}
                >
                  {settings.autoplay ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Notifications Section */}
        <div className="settings-section">
          <div className="section-header" onClick={() => toggleSection('notifications')}>
            <Bell size={24} />
            <h2>Notifications</h2>
            <ChevronDown size={20} className={`chevron ${expanded.notifications ? 'rotated' : ''}`} />
          </div>
          {expanded.notifications !== false && (
            <div className="section-content">
              <div className="toggle-item">
                <label>App Notifications</label>
                <button 
                  className={`toggle-btn ${settings.notifications ? 'active' : ''}`}
                  onClick={() => updateSetting('notifications', !settings.notifications)}
                >
                  {settings.notifications ? 'ON' : 'OFF'}
                </button>
              </div>
              <div className="toggle-item">
                <label>Account Updates</label>
                <button 
                  className={`toggle-btn ${settings.accountNotifications ? 'active' : ''}`}
                  onClick={() => updateSetting('accountNotifications', !settings.accountNotifications)}
                >
                  {settings.accountNotifications ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Account Section */}
        <div className="settings-section">
          <div className="section-header" onClick={() => toggleSection('account')}>
            <User size={24} />
            <h2>Account</h2>
            <ChevronDown size={20} className={`chevron ${expanded.account ? 'rotated' : ''}`} />
          </div>
          {expanded.account !== false && (
            <div className="section-content">
              <div className="setting-item">
                <label>Username</label>
                <div className="info-text">vfx_user_123</div>
              </div>
              <div className="setting-item">
                <label>Email</label>
                <div className="info-text">user@example.com</div>
              </div>
              <button className="logout-btn">Logout</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;

