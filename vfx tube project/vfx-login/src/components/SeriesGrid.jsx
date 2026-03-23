import React from 'react';
import SeriesCard from './SeriesCard';
import './SeriesGrid.css';

const SeriesGrid = () => {
    // Sample series data - replace with your actual data
    const seriesData = [
        {
            id: 'battle-through-heavens',
            title: '🔥 Battle Through the Heavens',
            subtitle: 'Yuewen Animation English • 234 episodes',
            views: '2.2M views',
            time: '2 years ago',
            episodes: '234'
        },
        {
            id: 'soul-land',
            title: '⚡ Soul Land',
            subtitle: 'Tencent Animation • 156 episodes',
            views: '1.8M views',
            time: '1 year ago',
            episodes: '156'
        },
        {
            id: 'sword-art-online',
            title: '🗡️ Sword Art Online',
            subtitle: 'A-1 Pictures • 96 episodes',
            views: '3.1M views',
            time: '3 years ago',
            episodes: '96'
        },
        {
            id: 'naruto',
            title: '🍃 Naruto Shippuden',
            subtitle: 'Studio Pierrot • 500 episodes',
            views: '5.2M views',
            time: '4 years ago',
            episodes: '500'
        },
        {
            id: 'one-piece',
            title: '🏴‍☠️ One Piece',
            subtitle: 'Toei Animation • 1000+ episodes',
            views: '4.8M views',
            time: '5 years ago',
            episodes: '1000+'
        },
        {
            id: 'dragon-ball',
            title: '🐉 Dragon Ball Super',
            subtitle: 'Toei Animation • 131 episodes',
            views: '3.5M views',
            time: '2 years ago',
            episodes: '131'
        }
    ];

    return (
        <div className="series-grid">
            <h2 className="section-title">🎬 Popular Anime Series</h2>
            <div className="series-container">
                {seriesData.map((series) => (
                    <SeriesCard key={series.id} series={series} />
                ))}
            </div>
        </div>
    );
};

export default SeriesGrid;

