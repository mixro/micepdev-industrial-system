import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import { pages } from '../routes.js';
import { contact, socials, whatsappUrl } from '../data/site.js';

export default function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="wrap footer-top">
        <div className="footer-brand">
          <Logo variant="white" />
          <p>Engineering simulation and intelligence. Dar es Salaam, Tanzania.</p>
          <div className="socials">
            {socials.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`MicepDev on ${s.name}`}>
                <Icon name={s.icon} size={20} />
              </a>
            ))}
          </div>
        </div>
        <div className="footer-cols">
          <div>
            <h2 className="footer-h">Explore</h2>
            {pages.map((p) => <Link key={p.path} to={p.path}>{p.label}</Link>)}
          </div>
          <div>
            <h2 className="footer-h">Contact</h2>
            <a className="footer-icon-link" href={`mailto:${contact.email}`}><Icon name="mail" size={16} />{contact.email}</a>
            <a className="footer-icon-link" href={contact.phoneHref}><Icon name="phone" size={16} />{contact.phone}</a>
            <a className="footer-icon-link" href={whatsappUrl()} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={16} />WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="wrap footer-bottom">© {new Date().getFullYear()} MicepDev</div>
    </footer>
  );
}
