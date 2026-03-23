import React, { useState } from 'react';
import { Search, Menu } from 'lucide-react';
import './Header.css';

const Header = ({ onMenuClick }) => {
    const [isSearchFocused, setIsSearchFocused] = useState(false);

    return (
        <header className="header">
            <div className="header-left">
                <button className="menu-btn" onClick={onMenuClick}>
                    <Menu size={24} />
                </button>
                <div className="logo-container">
                    <img 
                        src="/vfx-logo.svg" 
                        alt="VFX Tube" 
                        className="logo"
                    />
                    <span className="logo-text">VFX Tube</span>
                </div>
            </div>

            <div className={`search-container ${isSearchFocused ? 'focused' : ''}`}>
                <input
                    type="text"
                    placeholder="Search videos..."
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setIsSearchFocused(false)}
                />
                <button className="search-btn">
                    <Search size={20} />
                </button>
            </div>

            <div className="header-right">
                <button className="logout-btn">
                    Logout
                </button>
            </div>
        </header>
    );
};

export default Header; 