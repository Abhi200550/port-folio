import { Link, NavLink } from 'react-router-dom'
export default function Navbar() {
  return <header>
    <Link to="/" className="logo" aria-label="Abhishek C N home"><img width="38" height="38" src="/favicon.svg" alt="" />ACN</Link>
    <nav aria-label="Main">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/projects">Projects</NavLink>
      <NavLink to="/about">About</NavLink>
    </nav>
    <NavLink to="/contact" className="lineBtn">Contact ↗</NavLink>
  </header>
}
