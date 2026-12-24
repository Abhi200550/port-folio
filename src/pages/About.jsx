import { Link } from 'react-router-dom'
export default function About(){
  return <section className="detail">
    <div className="mono">Bengaluru, India</div>
    <h1>About me<span>.</span></h1>
    <p>I’m Abhishek C N, a final-year B.E. student in Computer Science and Design at Dayananda Sagar College of Engineering. I expect to graduate in June 2027.</p>
    <h2>How I work</h2>
    <p>I start by looking at the task a person needs to finish. For Shortlist, that meant letting students track two roles at the same company without overwriting either application. I carried that decision through the interface, database and tests.</p>
    <h2>Experience</h2><p>At VV Technologies in Tumkur, I worked on documentation and code development during internships in 2022 and 2023.</p>
    <h2>Tools I use</h2><p>React, JavaScript, TypeScript, CSS, Node.js, Express, Python, FastAPI, PostgreSQL and MongoDB.</p>
    <Link to="/contact" className="primary">Get in touch ↗</Link>
  </section>
}
