import { Link } from 'react-router-dom';

function Home() {
    return (
        <section className="grid-item hero" id="home">
            <div className="hero-content">
                <div className="status-badge">
                    <span className="pulse"></span> Status: Open for Recruitment
                </div>
                <h1 className="hero-title">CS Logic <br /><span className="accent-x">x</span> Design Intuition.</h1>
                <p className="hero-subtitle">System Architect & Interaction Designer. <br />B.Tech CS & Design @ Dayananda Sagar College of Engineering (DSCE).</p>
                <div className="cta-container">
                    <Link to="/contact">
                        <button className="brutalist-btn primary" data-text="INIT_CONTACT">INIT_CONTACT</button>
                    </Link>
                    <Link to="/projects">
                        <button className="brutalist-btn secondary" data-text="VIEW_LOGS">VIEW_LOGS</button>
                    </Link>
                </div>
            </div>
            <div className="hero-visual" id="hero-visual">
                <div className="cube-wireframe"></div>
            </div>
        </section>
    );
}

export default Home;
