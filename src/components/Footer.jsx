import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import { pages } from '../routes.js';
import { contact } from '../data/site.js';

export default function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="wrap footer-top">
        <div className="footer-brand">
          <Logo variant="white" />
          <p>Engineering simulation and intelligence. Dar es Salaam, Tanzania.</p>
        </div>
        <div className="footer-cols">
          <div>
            <h2 className="footer-h">Explore</h2>
            {pages.map((p) => <Link key={p.path} to={p.path}>{p.label}</Link>)}
          </div>
          <div>
            <h2 className="footer-h">Contact</h2>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.website}>{contact.website.replace('https://', '')}</a>
            {contact.whatsapp && <a href={contact.whatsapp}>WhatsApp</a>}
          </div>
        </div>
      </div>
      <div className="wrap footer-bottom">© {new Date().getFullYear()} MicepDev</div>
    </footer>
  );
}
