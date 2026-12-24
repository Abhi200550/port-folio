import { useState } from 'react'

const configured = Boolean(import.meta.env.VITE_FIREBASE_API_KEY &&
  import.meta.env.VITE_FIREBASE_PROJECT_ID && import.meta.env.VITE_FIREBASE_APP_ID)

function MessageForm(){
  const [status,setStatus]=useState('')
  async function send(event) {
    event.preventDefault()
    const form=event.currentTarget
    if(status==='Sending…')return
    const data=Object.fromEntries(new FormData(form))
    if(Object.values(data).some(v=>!v.trim()))return setStatus('Please complete every field.')
    setStatus('Sending…')
    try {
      const {submitContact}=await import('../services/contacts')
      await submitContact(data)
      form.reset()
      setStatus('Thanks, your message was received.')
    }catch{setStatus('Unable to send. Please reach out on LinkedIn instead.')}
  }
  return <form onSubmit={send}>
    <label>Name<input required name="name" autoComplete="name" maxLength="100"/></label>
    <label>Email<input required name="email" type="email" autoComplete="email" maxLength="254"/></label>
    <label>Message<textarea required name="message" maxLength="2000" rows="5"/></label>
    <button className="primary" disabled={status==='Sending…'}>Send message</button><p role="status">{status}</p>
  </form>
}
export default function Contact(){
  return <section className="detail">
    <div className="mono status">Open to internships</div><h1>Let’s talk<span>.</span></h1>
    <p>I’m based in Bengaluru and interested in UI development and full-stack roles. If you’re hiring or want to discuss a project, reach me on LinkedIn.</p>
    <div className="actions"><a className="primary" href="https://www.linkedin.com/in/abhishekcn26/">LinkedIn ↗</a><a className="lineBtn" href="https://github.com/Abhi200550">GitHub ↗</a></div>
    {configured&&<MessageForm/>}
  </section>
}
