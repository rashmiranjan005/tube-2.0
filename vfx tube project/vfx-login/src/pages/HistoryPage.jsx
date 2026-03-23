import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Trash2, X, Play, ChevronLeft } from 'lucide-react';
import './HistoryPage.css';

const HistoryPage = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    try {
      const saved = localStorage.getItem('watchHistory');
      const historyItems = saved ? JSON.parse(saved) : [];
      setHistory(historyItems.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)));
    } catch (error) {
      console.error('Failed to load history:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addToHistory = (item) => {
    const now = new Date().toISOString();
    const newItem = { ...item, timestamp: now };
    const updatedHistory = [newItem, ...history.filter(h => h.id !== item.id)].slice(0, 50); // Keep top 50
    setHistory(updatedHistory);
    localStorage.setItem('watchHistory', JSON.stringify(updatedHistory));
  };

  const removeFromHistory = (id) => {
    const updated = history.filter(item => item.id !== id);
    setHistory(updated);
    localStorage.setItem('watchHistory', JSON.stringify(updated));
  };

  const clearAllHistory = () => {
    if (window.confirm('Clear all watch history?')) {
      setHistory([]);
      localStorage.removeItem('watchHistory');
    }
  };

  const playVideo = (playlistId, videoId) => {
    addToHistory({ id: videoId, playlistId, title: `Episode from ${playlistId}` });
    navigate(`/playlist/${playlistId}`);
  };

  if (isLoading) {
    return <div className="history-loading">Loading history...</div>;
  }

  return (
    <div className="history-page">
      <div className="history-header">
        <button className="back-btn" onClick={() => navigate('/magic')}>
          <ChevronLeft size={24} /> Back
        </button>
        <div className="header-title">
          <Clock size={28} />
          <h1>Watch History</h1>
        </div>
        {history.length > 0 && (
          <button className="clear-all-btn" onClick={clearAllHistory}>
            <Trash2 size={20} /> Clear All
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="empty-history">
          <Clock size={64} className="empty-icon" />
          <h2>No watch history yet</h2>
          <p>Watch some series to see your recently viewed episodes here.</p>
          <button className="empty-cta" onClick={() => navigate('/magic/series')}>
            Start Watching Series
          </button>
        </div>
      ) : (
        <div className="history-grid">
          {history.map((item) => (
            <div key={item.id} className="history-item">
              <div 
                className="history-thumb" 
                onClick={() => playVideo(item.playlistId, item.id)}
                style={{ backgroundImage: `url(${item.thumb || '/preview1.png'})` }}
              >
                <Play size={24} className="play-overlay" />
              </div>
              <div className="history-info">
                <div className="history-title">{item.title}</div>
                <div className="history-meta">
                  <span>{item.playlistId}</span>
                  <span>{new Date(item.timestamp).toLocaleString()}</span>
                </div>
              </div>
              <button 
                className="remove-btn" 
                onClick={() => removeFromHistory(item.id)}
                title="Remove from history"
              >
                <X size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryPage;

