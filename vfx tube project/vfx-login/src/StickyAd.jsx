import React, { useState, useRef, useEffect } from 'react';
import { X, Volume2, VolumeX, Maximize2, Minimize2 } from 'lucide-react';
import './StickyAd.css';
import adConfigs from '../src/adConfigs';  // Import the external configuration

// Add your ads here - Simple format
const adConfigs = {
    myNewAd: {
        video: '/ads/my-ad.mp4',  // Put your video name here
        title: '✨ samsung',  // Change this
        description: 'for advance engeneer choice',  // Change this
        ctaText: 'Click Here',  // Change button text
        ctaLink: 'https://www.samsung.com/in/smartphones/galaxy-s25-ultra/buy/'  // Change where it goes when clicked
    }
};

const StickyAd = ({ onClose, adType = 'myNewAd' }) => {
    const [isMuted, setIsMuted] = useState(true);
    const [isMinimized, setIsMinimized] = useState(false);
    const [timeLeft, setTimeLeft] = useState(10);
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);
    const [videoError, setVideoError] = useState(false);
    const videoRef = useRef(null);
    const timerRef = useRef(null);

    const currentAd = adConfigs[adType];

    // Handle timer countdown
    useEffect(() => {
        if (timeLeft > 0) {
            timerRef.current = setInterval(() => {
                setTimeLeft(prev => prev - 1);
            }, 1000);
        } else {
            clearInterval(timerRef.current);
        }

        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };
    }, [timeLeft]);

    const handleVideoLoaded = () => {
        setIsVideoLoaded(true);
        if (videoRef.current) {
            videoRef.current.play().catch(error => {
                console.error('Video playback failed:', error);
                setVideoError(true);
            });
        }
    };

    const handleVideoError = () => {
        console.error('Video failed to load');
        setVideoError(true);
    };

    const handleVideoEnded = () => {
        if (videoRef.current) {
            videoRef.current.play();
        }
    };

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !videoRef.current.muted;
            setIsMuted(!isMuted);
        }
    };

    const toggleMinimize = () => {
        setIsMinimized(!isMinimized);
    };

    const handleCtaClick = () => {
        window.open(currentAd.ctaLink, '_blank');
    };

    const handleClose = () => {
        if (timeLeft === 0) {
            onClose();
        }
    };

    return (
        <div className={`sticky-ad ${isMinimized ? 'minimized' : ''}`}>
            <div className="ad-header">
                <div className="ad-badge">AD</div>
                <div className="ad-controls">
                    <button onClick={toggleMute} className="control-btn">
                        {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                    </button>
                    <button onClick={toggleMinimize} className="control-btn">
                        {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
                    </button>
                    <button 
                        onClick={handleClose} 
                        className={`control-btn ${timeLeft > 0 ? 'disabled' : ''}`}
                        disabled={timeLeft > 0}
                    >
                        <X size={16} />
                    </button>
                </div>
            </div>
            
            <div className="ad-content">
                {!isVideoLoaded && !videoError && (
                    <div className="video-placeholder">
                        <div className="loading-spinner"></div>
                        <p>Loading Ad...</p>
                    </div>
                )}
                
                {videoError && (
                    <div className="video-placeholder error">
                        <p>⚠️ Failed to load video</p>
                        <p>Please try again later</p>
                    </div>
                )}

                <video
                    ref={videoRef}
                    className={`ad-video ${!isVideoLoaded ? 'hidden' : ''}`}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    onLoadedData={handleVideoLoaded}
                    onError={handleVideoError}
                    onEnded={handleVideoEnded}
                >
                    <source src={currentAd.video} type="video/mp4" />
                    Your browser does not support video playback.
                </video>
                
                <div className="ad-info">
                    <h3>{currentAd.title}</h3>
                    <p>{currentAd.description}</p>
                    <button className="cta-button" onClick={handleCtaClick}>
                        {currentAd.ctaText}
                    </button>
                </div>
            </div>

            {timeLeft > 0 && (
                <div className="ad-timer">
                    {timeLeft}s
                </div>
            )}
        </div>
    );
};

export default StickyAd; 