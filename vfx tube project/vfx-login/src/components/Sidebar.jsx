import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, PlaySquare, List, History, Settings, Info, Shield, AlertTriangle, Menu } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const location = useLocation();
    
    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    return (
        <>
            <button className="menu-toggle" onClick={toggleSidebar}>
                <Menu size={24} />
            </button>

            <div className={`sidebar ${isOpen ? 'open' : ''}`}>
                <nav className="nav-menu">
<Link to="/magic" className={`nav-item ${location.pathname === '/magic' ? 'active' : ''}`}>
                        <Home size={20} />
                        <span>Home</span>
                    </Link>
                    
                    <Link to="/magic/series" className={`nav-item ${location.pathname === '/magic/series' ? 'active' : ''}`}>
                        <PlaySquare size={20} />
                        <span>Series Playlists</span>
                    </Link>
                    
                    <Link to="/magic/mylist" className={`nav-item ${location.pathname === '/magic/mylist' ? 'active' : ''}`}>
                        <List size={20} />
                        <span>My List</span>
                    </Link>
                    
                    <Link to="/magic/history" className={`nav-item ${location.pathname === '/magic/history' ? 'active' : ''}`}>
                        <History size={20} />
                        <span>History</span>
                    </Link>
                    
                    <Link to="/magic/settings" className={`nav-item ${location.pathname === '/magic/settings' ? 'active' : ''}`}>
                        <Settings size={20} />
                        <span>Settings</span>
                    </Link>

                    <div className="nav-divider"></div>

                    <Link to="/about" className="nav-item">
                        <Info size={20} />
                        <span>About Us</span>
                    </Link>
                    
                    <Link to="/privacy" className="nav-item">
                        <Shield size={20} />
                        <span>Privacy Policy</span>
                    </Link>
                    
                    <Link to="/disclaimer" className="nav-item">
                        <AlertTriangle size={20} />
                        <span>Disclaimer</span>
                    </Link>
                </nav>
            </div>
        </>
    );
};

export default Sidebar; 