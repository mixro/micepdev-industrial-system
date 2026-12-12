import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Logo from './Logo.jsx';
import { pages } from '../routes.js';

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
          {pages.map((p) => (
            <NavLink key={p.path} to={p.path} onClick={close}>{p.label}</NavLink>
          ))}
          <Link className="btn btn-dark" to="/universities-and-industry" onClick={close}>Book a demo</Link>
        </div>
      </nav>
    </header>
  );
}
