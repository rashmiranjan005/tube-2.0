import React, { useEffect } from 'react';
import './OfflinePage.css';

const OfflinePage = () => {
    useEffect(() => {
        // Create floating stars
        for (let i = 0; i < 20; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.innerHTML = '🌟';
            star.style.left = Math.random() * 100 + 'vw';
            star.style.top = Math.random() * 100 + 600 + 'px';
            star.style.animationDuration = (Math.random() * 3 + 2) + 's';
            document.body.appendChild(star);
        }

        // Cleanup function to remove stars
        return () => {
            const stars = document.querySelectorAll('.star');
            stars.forEach(star => star.remove());
        };
    }, []);

    return (
        <div className="container">
            <div className="wifi-symbol">
                <div className="wifi1"></div>
                <div className="wifi2"></div>
                <div className="wifi3"></div>
                <div className="wifi-dot"></div>
            </div>

            <div className="funny-character">🧑‍🎤</div>
            <div className="speech-bubble">Brooo... No WiFi?</div>

            <div className="text">⚠️ You are <strong>offline</strong></div>
            <div className="vfx-tube">✨ VFX Tube ✨</div>
        </div>
    );
};

export default OfflinePage; 