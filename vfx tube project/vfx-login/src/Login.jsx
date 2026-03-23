import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import * as THREE from 'three';
import { useNavigate } from 'react-router-dom';
import { Film, Play, Video, Volume2, VolumeX, User, Lock, Eye, EyeOff } from 'lucide-react';
import './Login.css';

const Login = () => {
    const containerRef = useRef(null);
    const pinRef = useRef(null);
    const particlesRef = useRef(null);
    const videoRef = useRef(null);
    const navigate = useNavigate();
    const [isMuted, setIsMuted] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    
    // GSAP animations setup
    useEffect(() => {
        // Initial animation for container with bounce effect
        gsap.from(containerRef.current, {
            duration: 2,
            y: -100,
            opacity: 0,
            ease: "elastic.out(1, 0.5)",
            delay: 0.5
        });

        // Enhanced diamond pin animation
        gsap.to(pinRef.current, {
            rotation: 360,
            duration: 2,
            ease: "elastic.out(1, 0.3)",
            yoyo: true,
            repeat: -1,
            transformOrigin: "center"
        });

        // Particle system setup with enhanced effects
        setupParticles();

        // Three.js background effects
        setupThreeJsBackground();

        return () => {
            // Cleanup animations
            gsap.killTweensOf(containerRef.current);
            gsap.killTweensOf(pinRef.current);
        };
    }, []);

    // Enhanced particle system setup
    const setupParticles = () => {
        const particlesContainer = particlesRef.current;
        const particleCount = 30; // Increased count

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Random size and initial position
            const size = Math.random() * 8 + 4;
            gsap.set(particle, {
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                scale: Math.random() * 0.5 + 0.5,
                width: size,
                height: size
            });
            
            particlesContainer.appendChild(particle);
            animateParticle(particle);
        }
    };

    // Enhanced particle animation
    const animateParticle = (particle) => {
        gsap.to(particle, {
            duration: Math.random() * 15 + 10,
            y: -window.innerHeight,
            x: Math.random() * 400 - 200,
            rotation: Math.random() * 720 - 360,
            opacity: 0,
            ease: "none",
            repeat: -1,
            delay: Math.random() * 5,
            onComplete: () => {
                gsap.set(particle, {
                    y: window.innerHeight,
                    x: Math.random() * window.innerWidth,
                    opacity: 1
                });
            }
        });
    };

    // Three.js background setup
    const setupThreeJsBackground = () => {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true });
        
        renderer.setSize(window.innerWidth, window.innerHeight);
        document.body.appendChild(renderer.domElement);
        renderer.domElement.style.position = 'fixed';
        renderer.domElement.style.top = '0';
        renderer.domElement.style.left = '0';
        renderer.domElement.style.zIndex = '-3';

        // Create animated background geometry
        const geometry = new THREE.IcosahedronGeometry(20, 1);
        const material = new THREE.MeshPhongMaterial({
            color: 0x0088ff,
            wireframe: true,
            transparent: true,
            opacity: 0.1
        });
        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);

        // Add lights
        const light = new THREE.DirectionalLight(0xffffff, 1);
        light.position.set(0, 0, 1);
        scene.add(light);
        
        camera.position.z = 50;

        // Animation loop
        const animate = () => {
            requestAnimationFrame(animate);
            mesh.rotation.x += 0.001;
            mesh.rotation.y += 0.002;
            renderer.render(scene, camera);
        };
        animate();

        // Handle window resize
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    };

    // Handle form submission with animation
    const handleSubmit = (e) => {
        e.preventDefault();
        const username = e.target.username.value;
        const password = e.target.password.value;

        if (username && password) {
            // Enhanced exit animation
            gsap.timeline()
                .to(containerRef.current, {
                    scale: 1.1,
                    duration: 0.3,
                    ease: "power2.in"
                })
                .to(containerRef.current, {
                    y: -100,
                    opacity: 0,
                    duration: 0.5,
                    ease: "power4.in",
                    onComplete: () => {
                        localStorage.setItem('isLoggedIn', 'true');
                        localStorage.setItem('username', username);
                        navigate('/magic');
                    }
                });
        }
    };

    // Enhanced flip animation
    const handleFlip = (isSignup) => {
        gsap.to(containerRef.current, {
            rotationY: isSignup ? 180 : 0,
            duration: 1.5,
            ease: "power2.inOut",
            transformStyle: "preserve-3d"
        });
    };

    // Toggle video sound
    const toggleSound = () => {
        if (videoRef.current) {
            videoRef.current.muted = !videoRef.current.muted;
            setIsMuted(!isMuted);
        }
    };

    return (
        <div className="login-page">
            <div className="video-controls">
                <button onClick={toggleSound} className="sound-toggle">
                    {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
            </div>

            <video
                ref={videoRef}
                className="background-video"
                autoPlay
                muted={isMuted}
                loop
                playsInline
                preload="auto"
            >
                <source src="/login.mp4" type="video/mp4" />
            </video>

            <div className="overlay"></div>
            <div className="particles" ref={particlesRef}></div>

            <div className="container" ref={containerRef}>
                <div className="pin" ref={pinRef}></div>

                <div className="face front">
                    <h2>Login</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="input-box">
                            <User className="input-icon" size={20} />
                            <input type="text" name="username" placeholder="Username" required />
                        </div>
                        <div className="input-box">
                            <Lock className="input-icon" size={20} />
                            <input 
                                type={showPassword ? "text" : "password"} 
                                name="password" 
                                placeholder="Password" 
                                required 
                            />
                            <button 
                                type="button" 
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                        <button type="submit" className="btn">Login</button>
                    </form>
                    <div className="link">
                        <p>Don't have an account?</p>
                        <a href="#" onClick={() => handleFlip(true)}>Sign Up</a>
                    </div>
                </div>

                <div className="face back">
                    <h2>Sign Up</h2>
                    <div className="input-box">
                        <User className="input-icon" size={20} />
                        <input type="text" placeholder="Username" />
                    </div>
                    <div className="input-box">
                        <Lock className="input-icon" size={20} />
                        <input type="password" placeholder="Password" />
                    </div>
                    <button className="btn">Sign Up</button>
                    <div className="link">
                        <p>Already have an account?</p>
                        <a href="#" onClick={() => handleFlip(false)}>Login</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login; 