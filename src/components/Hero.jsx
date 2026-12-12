import { Mark } from './Logo.jsx';

export default function Hero() {
  return (
    <section id="top" className="wrap hero">
      <div className="hero-top">
        <div className="hero-logo" role="img" aria-label="MicepDev">
          <Mark className="hero-mark" />
          <span className="hero-word" aria-hidden="true">MicepDev</span>
        </div>
        <div className="hero-divider" aria-hidden="true" />
        <div className="hero-title">
          <div className="eyebrow accent">Digital twin platform</div>
          <h1>
            Industrial Systems
            <br />
            <span className="soft">&amp; Engineering Learning</span>
          </h1>
        </div>
      </div>
      <div className="hero-bottom">
        <p>
          Browser-based digital twins of real power grids, plants, water networks and railways. A virtual lab for
          engineering students, and a safe simulator for the teams who run the real thing.
        </p>
        <div className="btn-row">
          <a className="btn btn-primary" href="#prototypes">Explore the prototypes</a>
          <a className="btn btn-outline" href="#problem">Why it matters</a>
        </div>
      </div>
    </section>
  );
}
