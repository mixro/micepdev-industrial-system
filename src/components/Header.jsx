import { useState } from 'react';
import Logo from './Logo.jsx';

const links = [
  { href: '#problem', label: 'The problem' },
  { href: '#solution', label: 'What we build' },
  { href: '#prototypes', label: 'Prototypes' },
  { href: '#audience', label: 'Universities & industry' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <nav className="wrap nav" aria-label="Main">
        <Logo variant="white" />
        <button
          className="nav-toggle"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((o) => !o)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <div className={`nav-links${open ? ' open' : ''}`} id="nav-links">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>{l.label}</a>
          ))}
          <a className="btn btn-dark" href="#contact" onClick={close}>Book a demo</a>
        </div>
      </nav>
    </header>
  );
}
