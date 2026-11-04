import { useState } from 'react';
import { PROFILE } from '../content';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Contact from ${formData.name}`,
          _template: 'table',
        }),
      });
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus(''), 5000);
      } else setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section">
      <div className="wrap contact-grid">
        <div>
          <p className="section-label">Contact</p>
          <h2 className="section-title">{PROFILE.contactHeading}</h2>
          <p className="contact-lead">{PROFILE.contactLead}</p>
          <div className="contact-meta">
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <span>{PROFILE.location}</span>
            <a href={PROFILE.social.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={PROFILE.social.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            <span className="sr-only">Name</span>
            <input
              required
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </label>
          <label>
            <span className="sr-only">Email</span>
            <input
              required
              type="email"
              name="email"
              placeholder="Email address"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </label>
          <label>
            <span className="sr-only">Message</span>
            <textarea
              required
              name="message"
              rows={5}
              placeholder="Project, role, or opportunity..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
          </label>
          <button type="submit" className="btn btn-solid" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          {status === 'success' && <p className="form-ok">Message sent. I&apos;ll reply soon.</p>}
          {status === 'error' && (
            <p className="form-err">
              Something went wrong. Email me directly at {PROFILE.email}.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
