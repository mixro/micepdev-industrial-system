import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { prototypes } from '../data/prototypes.js';
import { contact, whatsappUrl } from '../data/site.js';
import { web3formsKey, web3formsEndpoint } from '../data/forms.js';

const requestTypes = [
  { id: 'demo', label: 'Live demo', subject: 'Demo request' },
  { id: 'university', label: 'University lab pilot', subject: 'Virtual lab pilot request' },
  { id: 'industry', label: 'Industrial pilot', subject: 'Industrial digital twin pilot request' },
];

const roles = ['Student', 'Lecturer / university staff', 'Engineer / industry', 'Other'];

export default function BookDemoPage() {
  const [params] = useSearchParams();
  const startType = requestTypes.some((t) => t.id === params.get('type')) ? params.get('type') : 'demo';
  const startTwin = prototypes.some((p) => p.id === params.get('twin')) ? params.get('twin') : '';
  const [type, setType] = useState(startType);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('botcheck')) return; // honeypot filled: quietly ignore
    const chosen = requestTypes.find((t) => t.id === type);
    const twin = prototypes.find((p) => p.id === data.get('prototype'));
    const payload = {
      access_key: web3formsKey,
      subject: `${chosen.subject}: ${data.get('organisation') || data.get('name')}`,
      from_name: 'MicepDev website',
      'Request type': chosen.label,
      name: data.get('name'),
      email: data.get('email'),
      Phone: data.get('phone') || '-',
      Organisation: data.get('organisation'),
      Role: data.get('role'),
      'Prototype of interest': twin ? twin.title : 'Not sure yet',
      'Preferred date': data.get('date') || '-',
      message: data.get('message') || '-',
      botcheck: '',
    };
    setStatus('sending');
    setError('');
    try {
      const res = await fetch(web3formsEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || 'The request could not be sent.');
      setStatus('sent');
      form.reset();
      window.scrollTo({ top: document.getElementById('book-form')?.offsetTop - 100 || 0, behavior: 'smooth' });
    } catch (err) {
      setStatus('error');
      setError(err.message || 'The request could not be sent.');
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Book a demo"
        title="See a twin running on your problem."
        lead="Tell us who you are and what you want to see. We reply within one working day to set a time."
      />
      <section className="wrap section book" id="book-form">
        <div className="book-grid">
          <aside className="book-side">
            <h2>What happens next</h2>
            <ol className="book-steps">
              <li><span>1</span><div><strong>We reply</strong><p>Within one working day, by email or WhatsApp.</p></div></li>
              <li><span>2</span><div><strong>30 minute walkthrough</strong><p>Online or on site. We run the twin you picked, live.</p></div></li>
              <li><span>3</span><div><strong>Pilot plan</strong><p>For labs and industry: one course or one asset, scoped together.</p></div></li>
            </ol>
            <div className="book-contact">
              <p>Prefer to talk now?</p>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp {contact.phone}</a>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </div>
          </aside>

          <div className="book-card">
            {status === 'sent' ? (
              <div className="book-done" role="status">
                <div className="book-done-icon" aria-hidden="true">✓</div>
                <h2>Request sent</h2>
                <p>Thank you. We have your request and will reply within one working day.</p>
                <div className="book-done-actions">
                  <Link className="btn btn-dark" to="/prototypes">Explore prototypes</Link>
                  <button type="button" className="btn btn-outline" onClick={() => setStatus('idle')}>Send another</button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate={false}>
                <fieldset className="book-types">
                  <legend>I want</legend>
                  {requestTypes.map((t) => (
                    <label key={t.id} className={type === t.id ? 'is-on' : ''}>
                      <input type="radio" name="type" value={t.id} checked={type === t.id} onChange={() => setType(t.id)} />
                      {t.label}
                    </label>
                  ))}
                </fieldset>

                <div className="book-fields">
                  <label>Full name<input name="name" required autoComplete="name" /></label>
                  <label>Email<input name="email" type="email" required autoComplete="email" /></label>
                  <label><span>Phone or WhatsApp <em>optional</em></span><input name="phone" type="tel" autoComplete="tel" /></label>
                  <label>{type === 'industry' ? 'Company' : 'University or organisation'}<input name="organisation" required autoComplete="organization" /></label>
                  <label>I am a
                    <select name="role" required defaultValue={type === 'industry' ? roles[2] : type === 'university' ? roles[1] : ''}>
                      <option value="" disabled>Choose one</option>
                      {roles.map((r) => <option key={r}>{r}</option>)}
                    </select>
                  </label>
                  <label>Prototype of interest
                    <select name="prototype" defaultValue={startTwin}>
                      <option value="">Not sure yet</option>
                      {prototypes.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                    </select>
                  </label>
                  <label><span>Preferred date <em>optional</em></span><input name="date" type="date" /></label>
                  <label className="book-wide">What should we know?<textarea name="message" rows={4} placeholder={type === 'university' ? 'Course, number of students, semester…' : type === 'industry' ? 'Asset or system, site, what you want to monitor…' : 'What you want to see in the demo…'} /></label>
                  <input type="checkbox" name="botcheck" className="book-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                </div>

                {status === 'error' && (
                  <p className="book-error" role="alert">{error} Please try again, or email us at <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
                )}

                <button className="btn btn-orange book-submit" type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send request'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
