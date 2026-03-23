import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Plus, Minus, Trash2, Play, ChevronLeft, Heart } from 'lucide-react';
import './MyListPage.css';

const MyListPage = () => {
  const navigate = useNavigate();
  const [myList, setMyList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Sample series data for new saves
  const sampleSeries = [
    { id: 'battle-through-heavens', title: '🔥 Battle Through the Heavens', subtitle: 'Yuewen Animation • 234 episodes', episodes: 234 },
    { id: 'soul-land', title: '⚡ Soul Land', subtitle: 'Tencent Animation • 156 episodes', episodes: 156 },
    { id: 'sword-art-online', title: '🗡️ Sword Art Online', subtitle: 'A-1 Pictures • 96 episodes', episodes: 96 }
  ];

  useEffect(() => {
    loadMyList();
  }, []);

  const loadMyList = () => {
    try {
      const saved = localStorage.getItem('myList');
      const listItems = saved ? JSON.parse(saved) : [];
      setMyList(listItems);
    } catch (error) {
      console.error('Failed to load my list:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleItem = (id) => {
    const exists = myList.some(item => item.id === id);
    let updated;

    if (exists) {
      updated = myList.filter(item => item.id !== id);
    } else {
      const item = sampleSeries.find(s => s.id === id) || { id, title: `Series ${id}`, subtitle: 'Custom series', episodes: 0 };
      updated = [item, ...myList];
    }

    setMyList(updated);
    localStorage.setItem('myList', JSON.stringify(updated));
  };

  const clearMyList = () => {
    if (window.confirm('Clear entire My List?')) {
      setMyList([]);
      localStorage.removeItem('myList');
    }
  };

  const playSeries = (id) => {
    navigate(`/playlist/${id}`);
  };

  if (isLoading) {
    return <div className="mylist-loading">Loading your list...</div>;
  }

  return (
    <div className="mylist-page">
      <div className="mylist-header">
        <button className="back-btn" onClick={() => navigate('/magic')}>
          <ChevronLeft size={24} /> Back
        </button>
        <div className="header-title">
          <Heart size={28} />
          <h1>My List</h1>
        </div>
        {myList.length > 0 && (
          <button className="clear-all-btn" onClick={clearMyList}>
            <Trash2 size={20} /> Clear All
          </button>
        )}
      </div>

      {myList.length === 0 ? (
        <div className="empty-mylist">
          <BookOpen size={64} className="empty-icon" />
          <h2>Your My List is empty</h2>
          <p>Save series and playlists here to watch later.</p>
          <div className="sample-add">
            <p>Try adding some popular series:</p>
            {sampleSeries.slice(0, 3).map(series => (
              <button 
                key={series.id} 
                className="add-sample-btn"
                onClick={() => toggleItem(series.id)}
              >
                <Plus size={18} /> {series.title}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mylist-grid">
          {myList.map((item) => (
            <div key={item.id} className="mylist-card">
              <div 
                className="mylist-thumb" 
                onClick={() => playSeries(item.id)}
                style={{ backgroundImage: `url(/preview${Math.floor(Math.random() * 3) + 1}.png)` }}
              >
                <Play size={28} className="play-overlay" />
                <span className="episodes-count">{item.episodes || 0} eps</span>
              </div>
              <div className="mylist-info">
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
              <button 
                className="toggle-btn"
                onClick={() => toggleItem(item.id)}
              >
                {myList.some(s => s.id === item.id) ? <Minus size={20} /> : <Plus size={20} />}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyListPage;

