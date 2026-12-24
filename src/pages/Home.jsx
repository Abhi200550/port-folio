import { Link } from 'react-router-dom'
import Sculpture from '../components/Sculpture'
import Projects from './Projects'
export default function Home() {
  return <>
    <section className="hero">
      <div>
        <div className="mono status">Open to internships</div>
        <h1>Abhishek C N<span>.</span></h1>
        <h2>Developer &amp; designer</h2>
        <p>I build web tools that help people test software, manage inventory and track job applications. I study Computer Science and Design in Bengaluru.</p>
        <div className="actions"><Link className="primary" to="/projects">Explore projects <span>↗</span></Link><Link className="lineBtn" to="/about">About me</Link></div>
      </div>
      <Sculpture />
    </section>
    <Projects featured />
  </>
}
