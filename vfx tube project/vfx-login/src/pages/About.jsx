import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about-container">
            <div className="about-content">
                <h1>About Us</h1>
                <div className="profile-section">
                    <div className="profile-image">
                        {/* Add your profile image here */}
                        <div className="image-placeholder">R</div>
                    </div>
                    <div className="profile-info">
                        <h2>Rashmi</h2>
                        <h3>Web Designer & Full Stack Developer</h3>
                        <p className="profile-description">
                            Passionate about creating beautiful and functional web experiences. 
                            Specializing in both frontend and backend development to deliver 
                            complete web solutions.
                        </p>
                        <div className="skills">
                            <h4>Skills:</h4>
                            <ul>
                                <li>Frontend Development (React, HTML5, CSS3, JavaScript)</li>
                                <li>Backend Development (Node.js, Express)</li>
                                <li>UI/UX Design</li>
                                <li>Responsive Web Design</li>
                                <li>Database Management</li>
                                <li>API Development</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About; 