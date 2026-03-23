import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Pause, Volume2, VolumeX, Maximize, Minimize, SkipBack, SkipForward, Settings } from 'lucide-react';
import './PlaylistPage.css';

const PlaylistPage = () => {
    const { playlistId } = useParams();
    const navigate = useNavigate();
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [showControls, setShowControls] = useState(true);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const videoRef = useRef(null);

    const [playlistsData, setPlaylistsData] = useState({});
    const [seriesData, setSeriesData] = useState(null);
    const [videos, setVideos] = useState([]); 

    useEffect(() => {
        setVideos(seriesData?.videos || []);
    }, [seriesData]);
    
    useEffect(() => {
        // Load playlists.json
        fetch('/playlists.json')
          .then(res => res.json())
          .then(data => {
            setPlaylistsData(data);
            const playlist = data[playlistId];
            if (playlist) {
              // Transform playlist data to match component structure
              setSeriesData({
                title: playlist.title,
                subtitle: 'Playlist',
                chineseText: playlist.title,
                description: `Your playlist: ${playlist.title}`,
                episodes: playlist.episodes.length,
                videos: playlist.episodes.map((ep, index) => ({
                  id: ep.vidId || `ep${index + 1}`,
                  title: ep.title,
                  channel: 'Playlist',
                  views: `${Math.floor(Math.random() * 1000 + 100)}K views`,
                  time: 'Custom playlist',
                  duration: 'Varies',
                  episode: `EP${index + 1}`,
                  videoUrl: '/my-ad.mp4',
                  thumb: ep.thumb
                }))
              });
            } else {
              // Fallback to hardcoded for other IDs
              const fallbackData = getFallbackSeriesData(playlistId);
              setSeriesData(fallbackData);
            }
          })
          .catch(err => {
            console.error('Failed to load playlists.json:', err);
            const fallbackData = getFallbackSeriesData(playlistId);
            setSeriesData(fallbackData);
          });
    }, [playlistId]);

    const getFallbackSeriesData = (id) => {
      const fallback = {
        'battle-through-heavens': {
          title: '🔥 Battle Through the Heavens',
          subtitle: 'Yuewen Animation English',
          chineseText: '斗破苍穹',
          description: '【Synopsis】Xiao yan is the genius boy of discipline.',
          episodes: 234,
          videos: [
            { id: 1, title: "EP 01", channel: "Yuewen Animation", views: "2.2M views", time: "2 years ago", duration: "37:33", episode: "EP01", videoUrl: "/my-ad.mp4" },
            { id: 2, title: "EP 02", channel: "Yuewen Animation", views: "626K views", time: "2 years ago", duration: "23:33", episode: "EP02", videoUrl: "/my-ad.mp4" },
            { id: 3, title: "EP 03", channel: "Yuewen Animation", views: "603K views", time: "2 years ago", duration: "27:26", episode: "EP03", videoUrl: "/my-ad.mp4" },
            { id: 4, title: "EP 04", channel: "Yuewen Animation", views: "671K views", time: "2 years ago", duration: "20:09", episode: "EP04", videoUrl: "/my-ad.mp4" },
            { id: 5, title: "EP 05", channel: "Yuewen Animation", views: "520K views", time: "2 years ago", duration: "19:26", episode: "EP05", videoUrl: "/my-ad.mp4" }
          ]
        }
        // Add other fallback series as needed
      };
      return fallback[id] || fallback['battle-through-heavens'];
    };

    if (!seriesData) {
      return <div className="loading">Loading playlist...</div>;
    }

    const currentVideo = videos[currentVideoIndex] || videos[0];

    const playVideo = (index) => {
        setCurrentVideoIndex(index);
        setIsPlaying(true);
        if (videoRef.current) {
            videoRef.current.src = videos[index].videoUrl;
            videoRef.current.play();
        }
    };

    const togglePlayPause = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    const toggleFullscreen = () => {
        if (videoRef.current) {
            if (!isFullscreen) {
                if (videoRef.current.requestFullscreen) {
                    videoRef.current.requestFullscreen();
                } else if (videoRef.current.webkitRequestFullscreen) {
                    videoRef.current.webkitRequestFullscreen();
                }
            } else {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                } else if (document.webkitExitFullscreen) {
                    document.webkitExitFullscreen();
                }
            }
            setIsFullscreen(!isFullscreen);
        }
    };

    const skipVideo = (direction) => {
        if (direction === 'next' && currentVideoIndex < videos.length - 1) {
            playVideo(currentVideoIndex + 1);
        } else if (direction === 'prev' && currentVideoIndex > 0) {
            playVideo(currentVideoIndex - 1);
        }
    };

    const formatTime = (time) => {
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    const handleTimeUpdate = () => {
        if (videoRef.current) {
            setCurrentTime(videoRef.current.currentTime);
        }
    };

    const handleLoadedMetadata = () => {
        if (videoRef.current) {
            setDuration(videoRef.current.duration);
        }
    };

    const handleSeek = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const percentage = clickX / rect.width;
        const newTime = percentage * duration;
        
        if (videoRef.current) {
            videoRef.current.currentTime = newTime;
            setCurrentTime(newTime);
        }
    };

    const showVideoMenu = (index) => {
        const video = videos[index];
        alert(`Video menu for: ${video.title}\n\nOptions:\n- Add to Watch Later\n- Save to playlist\n- Share\n- Report`);
    };

    const goBack = () => {
        navigate(-1);
    };

    // Add keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e) => {
            switch(e.key) {
                case 'ArrowUp':
                    if (currentVideoIndex > 0) playVideo(currentVideoIndex - 1);
                    break;
                case 'ArrowDown':
                    if (currentVideoIndex < videos.length - 1) playVideo(currentVideoIndex + 1);
                    break;
                case ' ':
                    e.preventDefault();
                    togglePlayPause();
                    break;
                case 'f':
                    toggleFullscreen();
                    break;
                case 'm':
                    toggleMute();
                    break;
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [currentVideoIndex, isPlaying, isMuted, isFullscreen]);

    // Auto-hide controls
    useEffect(() => {
        let timeout;
        if (showControls) {
            timeout = setTimeout(() => setShowControls(false), 3000);
        }
        return () => clearTimeout(timeout);
    }, [showControls]);

    return (
        <div className="playlist-page">
            {/* Mobile Header */}
            <div className="header">
                <button className="back-btn" onClick={goBack}>
                    <ArrowLeft size={24} />
                </button>
                <div className="header-actions">
                    <button className="header-btn">📺</button>
                    <button className="header-btn">🔍</button>
                    <button className="header-btn">⋮</button>
                </div>
            </div>

            <div className="main-content">
                {/* Video Player Section */}
                <div className="video-player-section">
                    <div className="video-player-container">
                        <video
                            ref={videoRef}
                            className="custom-video-player"
                            onTimeUpdate={handleTimeUpdate}
                            onLoadedMetadata={handleLoadedMetadata}
                            onEnded={() => skipVideo('next')}
                            onMouseMove={() => setShowControls(true)}
                            onMouseLeave={() => setShowControls(false)}
                        >
                            <source src={currentVideo.videoUrl} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>

                        {/* Video Controls Overlay */}
                        {showControls && (
                            <div className="video-controls-overlay">
                                <div className="video-progress-bar" onClick={handleSeek}>
                                    <div 
                                        className="video-progress-fill" 
                                        style={{ width: `${(currentTime / duration) * 100}%` }}
                                    />
                                </div>
                                
                                <div className="video-controls-main">
                                    <div className="video-controls-left">
                                        <button className="control-btn" onClick={togglePlayPause}>
                                            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                                        </button>
                                        <button className="control-btn" onClick={() => skipVideo('prev')}>
                                            <SkipBack size={18} />
                                        </button>
                                        <button className="control-btn" onClick={() => skipVideo('next')}>
                                            <SkipForward size={18} />
                                        </button>
                                        <div className="time-display">
                                            {formatTime(currentTime)} / {formatTime(duration)}
                                        </div>
                                    </div>
                                    
                                    <div className="video-controls-right">
                                        <button className="control-btn" onClick={toggleMute}>
                                            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                                        </button>
                                        <button className="control-btn">
                                            <Settings size={18} />
                                        </button>
                                        <button className="control-btn" onClick={toggleFullscreen}>
                                            {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Video Info Overlay */}
                        <div className="video-info-overlay">
                            <h3 className="current-video-title">{currentVideo.title}</h3>
                            <p className="current-video-meta">{currentVideo.channel} • {currentVideo.views}</p>
                        </div>
                    </div>
                </div>

                {/* Playlist Info Section */}
                <div className="playlist-info">
                    <div className="playlist-cover">
                        <div className="chinese-text">{seriesData.chineseText}</div>
                    </div>
                    
                    <div className="playlist-title">{seriesData.title}</div>
                    <div className="playlist-subtitle">{seriesData.subtitle}</div>
                    <div className="playlist-stats">Podcast • {seriesData.episodes} episodes • Updated 5 days ago</div>
                    
                    <div className="playlist-description">
                        {seriesData.description} <span className="show-more">more</span>
                    </div>

                    <div className="action-buttons">
                        <button className="play-btn" onClick={() => playVideo(0)}>
                            <Play size={16} />
                            Play All
                        </button>
                    </div>
                </div>

                {/* Video List */}
                <div className="video-list">
                    {videos.map((video, index) => (
                        <div 
                            key={video.id}
                            className={`video-item ${index === currentVideoIndex ? 'active' : ''}`}
                            onClick={() => playVideo(index)}
                        >
                            <div className="video-thumbnail">
                                <div className="thumbnail-placeholder">
                                    <Play size={32} />
                                </div>
                                <div className="episode-badge">{video.episode}</div>
                                <div className="video-duration">{video.duration}</div>
                            </div>
                            <div className="video-info">
                                <div className="video-title">{video.title}</div>
                                <div className="video-meta">
                                    {video.channel}<br/>
                                    {video.views} • {video.time}
                                </div>
                            </div>
                            <div className="video-actions">
                                <button 
                                    className="video-menu-btn" 
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        showVideoMenu(index);
                                    }}
                                >
                                    ⋮
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Navigation (Mobile) */}
            <div className="bottom-nav">
                <a href="#" className="nav-item">
                    <div className="nav-icon">🏠</div>
                    <div>Home</div>
                </a>
                <a href="#" className="nav-item">
                    <div className="nav-icon">🎬</div>
                    <div>Shorts</div>
                </a>
                <a href="#" className="nav-item">
                    <div className="nav-icon">➕</div>
                    <div></div>
                </a>
                <a href="#" className="nav-item active">
                    <div className="nav-icon">📺</div>
                    <div>Subscriptions</div>
                </a>
                <a href="#" className="nav-item">
                    <div className="nav-icon">👤</div>
                    <div>You</div>
                </a>
            </div>
        </div>
    );
};

export default PlaylistPage;
