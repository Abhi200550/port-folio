function Projects() {
    return (
        <>
            <section className="grid-item section-header" id="projects">
                <h2>&gt; SELECT * FROM Case_Studies;</h2>
            </section>

            {/* Project 1 */}
            <section className="grid-item project-card">
                <div className="project-info">
                    <div className="project-meta">
                        <span className="project-year">2026</span>
                        <span className="project-type">FULL-STACK AI</span>
                    </div>
                    <h3 className="project-title">Ultra Engine</h3>
                    <p className="project-desc">A deep integration of AI-driven test operation generation.</p>

                    <div className="architecture-snippet">
                        <div className="snippet-header">System Architecture</div>
                        <pre><code>{`Client <-> React/Vite
API <-> Python FastAPI
DB <-> PostgreSQL + pgvector
AI <-> LLM Orchestration`}</code></pre>
                    </div>

                    <a href="#" className="view-project-link">VIEW_CASE_STUDY <span className="arrow">-&gt;</span></a>
                </div>
                <div className="project-visual">
                    <div className="visual-placeholder blueprint-grid">
                        <span>VISUAL_RENDER_01</span>
                    </div>
                </div>
            </section>

            {/* Project 2 */}
            <section className="grid-item project-card reverse">
                <div className="project-info">
                    <div className="project-meta">
                        <span className="project-year">2025</span>
                        <span className="project-type">WEB3 / DEFI</span>
                    </div>
                    <h3 className="project-title">Nexus Protocol</h3>
                    <p className="project-desc">A highly scalable decentralized protocol visualizer interface.</p>

                    <div className="architecture-snippet">
                        <div className="snippet-header">System Architecture</div>
                        <pre><code>{`Client <-> Next.js
Contract <-> Solidity
Indexer <-> Graph API
State <-> Zustand`}</code></pre>
                    </div>

                    <a href="#" className="view-project-link">VIEW_CASE_STUDY <span className="arrow">-&gt;</span></a>
                </div>
                <div className="project-visual">
                    <div className="visual-placeholder radar-grid">
                        <span>VISUAL_RENDER_02</span>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Projects;
