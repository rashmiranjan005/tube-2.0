import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play } from 'lucide-react';
import './SeriesCard.css';

const SeriesCard = ({ series }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        // Navigate to playlist page with the series ID
        navigate(`/playlist/${series.id}`);
    };

    return (
        <div className="series-card" onClick={handleClick}>
            <div className="series-thumbnail">
                <div className="thumbnail-overlay">
                    <Play size={32} />
                </div>
                <div className="series-badge">{series.episodes} Episodes</div>
            </div>
            <div className="series-info">
                <h3 className="series-title">{series.title}</h3>
                <p className="series-subtitle">{series.subtitle}</p>
                <div className="series-meta">
                    <span className="series-views">{series.views}</span>
                    <span className="series-time">{series.time}</span>
                </div>
            </div>
        </div>
    );
};

export default SeriesCard;

