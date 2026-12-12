import { useEffect } from 'react';
import Globe from './Globe.jsx';

// Dark title band at the top of each inner page; also sets the tab title.
export default function PageHeader({ eyebrow, title, lead, docTitle }) {
  useEffect(() => {
    document.title = `${docTitle || eyebrow} | MicepDev`;
  }, [docTitle, eyebrow]);
  return (
    <header className="page-head">
      <Globe layout="side" />
      <div className="wrap page-head-inner">
        <div className="hero-chip page-chip">{eyebrow}</div>
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
      </div>
    </header>
  );
}
