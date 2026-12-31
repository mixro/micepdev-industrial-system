import { prototypes } from '../data/prototypes.js';
import { Link } from 'react-router-dom';
import Globe from './Globe.jsx';
import RotatingWord from './RotatingWord.jsx';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <Globe />
      <div className="wrap hero-inner" data-globe-anchor-phone>
        <div className="hero-row">
          <div className="hero-brand">
            <img className="hero-logo" src="/images/brand/micepdev-logo-white.png" alt="MicepDev" width="328" height="64" />
            <div className="hero-chip">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
              </svg>
              Digital twin systems
            </div>
          </div>
          <div className="hero-divider" aria-hidden="true" />
          <h1>
            Industrial Systems<span className="amp-desktop"> &amp;</span>
            <br />
            <span className="hero-accent">
              <span className="amp-mobile">&amp; </span>Engineering <RotatingWord words={["Learning", "Simulation", "Training"]} />
            </span>
          </h1>
        </div>
        <div className="hero-foot">
          <p className="hero-sub" data-globe-anchor>
            Live digital twins of real power, water, rail and industrial systems. A virtual lab for students. A safe
            simulator for industry.
          </p>
          <div className="btn-row hero-ctas">
            <Link className="btn btn-primary" to="/prototypes">Explore the prototypes</Link>
            <Link className="btn btn-glass" to="/the-problem">Why it matters</Link>
          </div>
        </div>
      </div>

      <aside className="hero-card" aria-label="Prototype summary">
        <div className="hero-card-top"><span>Prototypes</span><span className="live">● Live</span></div>
        <div className="hero-card-big">{prototypes.length} digital twins</div>
        <p>Power grids, water, rail, airports, seaports, industry, hospitals and robotics. Each one opens in a browser.</p>
      </aside>
    </section>
  );
}
