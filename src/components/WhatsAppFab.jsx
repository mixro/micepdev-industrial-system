import Icon from './Icon.jsx';
import { whatsappUrl } from '../data/site.js';

// Sticky "Chat on WhatsApp" button, bottom right on every page.
export default function WhatsAppFab() {
  return (
    <a className="wa-fab" href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <Icon name="whatsapp" size={26} />
      <span className="wa-fab__label">Chat on WhatsApp</span>
    </a>
  );
}
