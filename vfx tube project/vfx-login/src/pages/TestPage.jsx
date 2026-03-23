import React, { useState } from 'react';
import DemoAdVideo from '../components/DemoAdVideo';

const TestPage = () => {
    const [showAd, setShowAd] = useState(true);

    const handleAdClose = () => {
        setShowAd(false);
        // Optionally show the ad again after some time
        setTimeout(() => setShowAd(true), 30000); // Show again after 30 seconds
    };

    return (
        <div style={{ 
            minHeight: '100vh', 
            background: '#0f0f0f',
            color: 'white',
            padding: '20px'
        }}>
            <h1>VFX Tube Test Page</h1>
            <p>The demo ad should appear in the bottom right corner.</p>
            
            {showAd && <DemoAdVideo onClose={handleAdClose} />}
        </div>
    );
};

export default TestPage; 