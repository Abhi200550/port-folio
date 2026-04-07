import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    const [rotation, setRotation] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            const mouseX = e.clientX / window.innerWidth - 0.5;
            const mouseY = e.clientY / window.innerHeight - 0.5;
            const rotateX = mouseY * 10;
            const rotateY = -mouseX * 10;
            setRotation({ x: rotateX, y: rotateY });
        };

        const handleMouseLeave = () => {
            setRotation({ x: 0, y: 0 });
        };

        window.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    return (
        <nav className="navbar">
            <div
                className="nav-content"
                style={{ transform: `translateZ(20px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` }}
            >
                <Link to="/" className="logo glitch-hover" data-text="OS.PORTFOLIO" style={{ textDecoration: 'none' }}>OS.PORTFOLIO</Link>
                <div className="nav-links">
                    <Link to="/" className="nav-link">_HOME</Link>
                    <Link to="/about" className="nav-link">_ABOUT</Link>
                    <Link to="/projects" className="nav-link">_WORK</Link>
                    <Link to="/contact" className="nav-link">_CONTACT</Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
