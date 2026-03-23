import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, X } from 'lucide-react';
import './DemoAdVideo.css';

const DemoAdVideo = ({ onClose }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const [showPlayOverlay, setShowPlayOverlay] = useState(true);
    const [isVisible, setIsVisible] = useState(true);
    const [error, setError] = useState(null);
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        
        const handlePlay = () => {
            console.log('Video playing');
            setIsPlaying(true);
            setShowPlayOverlay(false);
        };
        
        const handlePause = () => {
            console.log('Video paused');
            setIsPlaying(false);
            setShowPlayOverlay(true);
        };

        const handleError = (e) => {
            console.error('Video error:', e);
            setError('Failed to load video');
        };

        video.addEventListener('play', handlePlay);
        video.addEventListener('pause', handlePause);
        video.addEventListener('error', handleError);

        return () => {
            video.removeEventListener('play', handlePlay);
            video.removeEventListener('pause', handlePause);
            video.removeEventListener('error', handleError);
        };
    }, []);

    const playVideo = () => {
        if (videoRef.current) {
            videoRef.current.play().catch(error => {
                console.error('Play failed:', error);
                setError('Failed to play video');
            });
        }
    };

    const playPauseVideo = () => {
        if (videoRef.current) {
            if (videoRef.current.paused) {
                playVideo();
            } else {
                videoRef.current.pause();
            }
        }
    };

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !videoRef.current.muted;
            setIsMuted(!isMuted);
        }
    };

    const fullscreenVideo = () => {
        if (videoRef.current) {
            if (videoRef.current.requestFullscreen) {
                videoRef.current.requestFullscreen();
            } else if (videoRef.current.webkitRequestFullscreen) {
                videoRef.current.webkitRequestFullscreen();
            }
        }
    };

    const handleClose = () => {
        setIsVisible(false);
        if (onClose) onClose();
    };

    if (!isVisible) return null;

    return (
        <div className="demo-ad-video">
            <div className="video-container">
                {/* Close button */}
                <button className="close-btn" onClick={handleClose}>
                    <X size={16} />
                </button>

                {/* Fallback content when no video */}
                <div className="fallback-content">
                    <h3>🎬 DEMO AD</h3>
                    <p>📱 VFX Promo</p>
                    {error && <p className="error-message">{error}</p>}
                </div>

                <video
                    ref={videoRef}
                    width="100%"
                    height="200"
                    poster="/placeholder-poster.jpg"
                    preload="metadata"
                    muted={isMuted}
                    loop
                >
                    <source src="/ads/demo-ad.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>

                <div className="video-overlay">
                    <div className="video-info">
                        <h4>🎬 DEMO AD</h4>
                        <p>📱 VFX Promo</p>
                    </div>
                    <div className="video-duration">10s</div>
                </div>

                {showPlayOverlay && (
                    <div className="play-overlay" onClick={playVideo}>
                        <div className="play-button">
                            <Play size={24} color="white" />
                        </div>
                    </div>
                )}
            </div>

            <div className="video-controls">
                <button onClick={playPauseVideo} className="control-btn">
                    {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                <button onClick={toggleMute} className="control-btn">
                    {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                <button onClick={fullscreenVideo} className="control-btn">
                    <Maximize size={16} />
                </button>
            </div>
        </div>
    );
};

export default DemoAdVideo; 