import { Link, useParams } from 'react-router-dom'
import { projects } from '../projects'

function Graphic({index}) {
  const shapes = [
    <g key="s">{Array.from({length:16},(_,i)=><rect key={i} x={-52+i*3} y={-25-i*2} width="84" height="64" rx="6" transform="skewY(-18)"/>)}</g>,
    <g key="e" transform="scale(1 .66) rotate(45)">{Array.from({length:25},(_,i)=><rect key={i} x={i%5*26-63} y={Math.floor(i/5)*26-63} width="22" height="22" fillOpacity={i%3===0?.8:.15} fill="currentColor"/>)}</g>,
    <g key="v">{Array.from({length:22},(_,i)=><ellipse key={i} rx={16+i*2} ry="48" transform={'rotate('+i*8+')'}/>)}</g>
  ]
  return <svg className={'art art'+index%3} aria-hidden="true" viewBox="-150 -80 300 160"><g fill="none" stroke="currentColor">{shapes[index%3]}</g></svg>
}

export default function Projects({featured=false}) {
  const {slug}=useParams()
  if(slug) {
    const item=projects.find(p=>p.slug===slug)
    if(!item) return <section><h1>Project not found</h1><Link to="/projects">All projects</Link></section>
    return <section className="detail">
      <Link className="mono" to="/projects">← All projects</Link>
      <h1>{item.title}</h1><div className="stack">{item.stack}</div>
      <h2>The problem</h2><p>{item.problem}</p>
      <h2>What I built</h2><p>{item.build}</p>
      <h2>Testing and limitations</h2><p>{item.check}</p>
      <a className="primary" href={'https://github.com/Abhi200550/'+item.repo+'/tree/refactor/project-structure-dec24'}>View source on GitHub ↗</a>
    </section>
  }
  const Heading=featured?'h2':'h1'
  return <section className="work">
    <div className="row"><Heading>{featured?'Selected work':'Projects'}</Heading>{featured&&<Link to="/projects">View all six →</Link>}</div>
    <div className="cards">{projects.slice(0,featured?3:projects.length).map((item,index)=>
      <Link className="card" key={item.slug} to={'/projects/'+item.slug}>
        <Graphic index={index}/>
        <div className="info"><small className="mono">{item.area}</small>
        <h3>{item.title} <span>↗</span></h3><p>{item.line}</p><div className="stack">{item.stack}</div></div>
      </Link>)}</div>
  </section>
}
