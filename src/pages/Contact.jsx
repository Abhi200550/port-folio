import { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Sending...');
        try {
            // NOTE: Firebase needs to be configured in src/firebase.js with accurate keys
            // for this to write to a real DB. For now, it will attempt and potentially fail if unconfigured.
            await addDoc(collection(db, "contacts"), {
                ...formData,
                timestamp: new Date()
            });
            setStatus('Message delivered to database.');
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            console.error("Error writing document: ", error);
            setStatus('Failed to send (Firebase configuration needed).');
        }
    };

    return (
        <>
            <section className="grid-item" id="contact" style={{ paddingTop: '2rem' }}>
                <div className="section-header" style={{ padding: '0', backgroundColor: 'transparent', margin: '2rem 0' }}>
                    <h2 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>// INITIALIZE_CONTACT_PROTOCOL</h2>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '600px' }}>
                    <input
                        type="text"
                        name="name"
                        placeholder="NAME_ID"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        style={{ padding: '1rem', backgroundColor: 'var(--charcoal)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="COMM_CHANNEL (EMAIL)"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        style={{ padding: '1rem', backgroundColor: 'var(--charcoal)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}
                    />
                    <textarea
                        name="message"
                        placeholder="TRANSMISSION_DATA"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        style={{
                            padding: '1rem', backgroundColor: 'var(--charcoal)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', resize: 'vertical'
                        }}
                    ></textarea>

                    <button type="submit" className="brutalist-btn primary" style={{ alignSelf: 'flex-start' }} data-text="TRANSMIT">TRANSMIT</button>

                    {status && <p style={{ color: 'var(--cyber-cyan)', marginTop: '1rem' }}>{status}</p>}
                </form>
            </section >

            <footer className="grid-item footer">
                <div className="footer-grid">
                    <div className="footer-col">
                        <h4>// CONNECT</h4>
                        <ul>
                            <li><a href="#" className="glitch-hover" data-text="GitHub.">GitHub.</a></li>
                            <li><a href="#" className="glitch-hover" data-text="LinkedIn.">LinkedIn.</a></li>
                            <li><a href="#" className="glitch-hover" data-text="Twitter.">Twitter.</a></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>// STATUS</h4>
                        <p>Building the future.</p>
                        <p>Location: Bangalore, IN</p>
                    </div>
                    <div className="footer-col end">
                        <h2>SYSTEM.EXIT()</h2>
                    </div>
                </div>
            </footer>
        </>
    );
}

export default Contact;
