function About() {
    return (
        <section className="grid-item" id="about">
            <div className="section-header" style={{ padding: '0', backgroundColor: 'transparent', borderBottom: '1px solid var(--border-color)', marginBottom: '3rem', paddingBottom: '2rem' }}>
                <h2>&gt; SELECT * FROM Users WHERE role="Engineer";</h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
                <div>
                    <h3 className="project-title" style={{ fontSize: '2rem' }}>About Me.</h3>
                    <p className="project-desc">I bridge the gap between heavy technical systems and pristine user interfaces. Combining Minimalism with Brutalist structures and a Cyberpunk edge creates my "Sophisticated Tech" approach.</p>
                    <p className="project-desc">My primary tech stack involves React, Node.js, Python, and Firebase. I aim to build high-end, professional tools that feel like a high-tech terminal filtered through a clean, modern lens.</p>
                </div>

                <div className="project-visual">
                    <div className="visual-placeholder blueprint-grid">
                        <span>SYSTEM_PROFILE_IMG</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
