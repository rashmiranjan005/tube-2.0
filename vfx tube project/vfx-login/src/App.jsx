import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './Login';
import MainLayout from './pages/MainLayout';
import OfflinePage from './OfflinePage';
import StickyAd from './StickyAd';
import PlaylistPage from './pages/PlaylistPage';
import SeriesGrid from './components/SeriesGrid';
import HistoryPage from './pages/HistoryPage';
import MyListPage from './pages/MyListPage';
import SettingsPage from './pages/SettingsPage';

function App() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showAd, setShowAd] = useState(true);
  const [currentAdType, setCurrentAdType] = useState('premiumCourse');

  useEffect(() => {
    // Add event listeners for online/offline status
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Rotate ads every 5 minutes
    const adTypes = ['premiumCourse', 'vfxPromo', 'coursePromo', 'toolPromo'];
    let currentIndex = 0;

    const rotateAd = () => {
      currentIndex = (currentIndex + 1) % adTypes.length;
      setCurrentAdType(adTypes[currentIndex]);
      setShowAd(true); // Show ad again if it was closed
    };

    const rotationInterval = setInterval(rotateAd, 5 * 60 * 1000); // 5 minutes

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearInterval(rotationInterval);
    };
  }, []);

  if (!isOnline) {
    return <OfflinePage />;
  }

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/magic" element={<MainLayout />}>
            {/* Add your other routes here as children of MainLayout */}
            <Route index element={<SeriesGrid />} />
            <Route path="series" element={<SeriesGrid />} />
            <Route path="mylist" element={<MyListPage />} />
            <Route path="history" element={<HistoryPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="about" element={<div>About Us</div>} />
            <Route path="privacy" element={<div>Privacy Policy</div>} />
            <Route path="disclaimer" element={<div>Disclaimer</div>} />
          </Route>
          <Route path="/playlist/:playlistId" element={<PlaylistPage />} />
        </Routes>
      </Router>
      {showAd && <StickyAd onClose={() => setShowAd(false)} adType={currentAdType} />}
    </>
  );
}

export default App; 