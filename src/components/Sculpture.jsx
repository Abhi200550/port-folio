import {useState} from 'react'

// Project a parametric trefoil with rings perpendicular to its tangent.
function point(t) {
  return [Math.sin(t)+2*Math.sin(2*t), Math.cos(t)-2*Math.cos(2*t), -Math.sin(3*t)]
}
function unit(v) {return v.map(x=>x/Math.hypot(...v))}
function rings(angle) {
  const lines=[]
  for(let i=0;i<165;i++){
    const t=i*2*Math.PI/165, c=point(t)
    const [x,y,z]=unit(point(t+.001).map((n,j)=>n-c[j]))
    const u=unit([y,-x,0]), v=[-z*u[1],z*u[0],x*u[1]-y*u[0]]
    const pts=[]
    for(let k=0;k<40;k++){
      const a=k*Math.PI/20
      const [l,m,n]=c.map((q,j)=>q+.65*(u[j]*Math.cos(a)+v[j]*Math.sin(a)))
      const X=l*Math.cos(angle)+m*Math.sin(angle), Y=m*Math.cos(angle)-l*Math.sin(angle)
      pts.push((240+X*62).toFixed(1)+','+(225+(Y*.97+n*.24)*62).toFixed(1))
    }
    lines.push({i,depth:c[2]-.24*c[1],pts:pts.join(' ')})
  }
  return lines.sort((a,b)=>a.depth-b.depth)
}
export default function Sculpture(){
  const [step,setStep]=useState(0)
  return <figure>
    <svg viewBox="0 0 480 470" role="img" aria-label="Wireframe trefoil knot drawn with 165 rings">
      {rings(.45+step*.6).map(r=><polygon key={r.i} points={r.pts} strokeOpacity={.64+.2*r.depth} stroke="#69f7df" strokeWidth="1.35" fill="#081617"/>)}
    </svg>
    <figcaption className="mono">Fig. 01 / Trefoil <button onClick={()=>setStep(s=>s+1)} aria-label="Rotate trefoil">↻ Rotate</button></figcaption>
  </figure>
}
