import Globe from './Globe.jsx';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <Globe />
      <div className="wrap hero-inner">
        <img className="hero-logo" src="/images/brand/micepdev-logo-white.png" alt="MicepDev" width="267" height="52" />
        <div className="hero-chip">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
          </svg>
          Digital twin platform
        </div>
        <h1>
          Industrial Systems
          <br />
          <span className="hero-accent">&amp; Engineering Learning</span>
        </h1>
        <p className="hero-sub">
          Live digital twins of real power, water, rail and industrial systems. A virtual lab for students. A safe
          simulator for industry.
        </p>
      </div>

      <div className="btn-row hero-ctas">
        <a className="btn btn-primary" href="#prototypes">Explore the prototypes</a>
        <a className="btn btn-glass" href="#problem">Why it matters</a>
      </div>

      <aside className="hero-card" aria-label="Platform summary">
        <div className="hero-card-top"><span>Prototypes</span><span className="live">● Live</span></div>
        <div className="hero-card-big">8 digital twins</div>
        <p>Power grids, water, rail, industry, hospitals and robotics. Each one opens in a browser.</p>
      </aside>
    </section>
  );
}
