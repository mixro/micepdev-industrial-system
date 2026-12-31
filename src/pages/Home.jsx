import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import Prototypes from '../components/Prototypes.jsx';

const overview = [
  { to: '/the-problem', n: '01', title: 'The problem', text: 'Why students and engineers rarely get to touch the systems they learn and run.' },
  { to: '/what-we-build', n: '02', title: 'What we build', text: 'One simulation engine, two products: a virtual lab and an industrial twin.' },
  { to: '/prototypes', n: '03', title: 'Prototypes', text: 'Ten live digital twins: power, water, rail, airports, seaports, industry, hospitals and robotics.' },
  { to: '/universities-and-industry', n: '04', title: 'Universities & industry', text: 'Start a lab pilot or an industrial pilot built on your own system.' },
];

export default function Home() {
  useEffect(() => {
    document.title = 'MicepDev | Industrial Systems & Engineering Learning';
  }, []);
  return (
    <>
      <Hero />
      <section className="wrap section overview" aria-labelledby="overview-title">
        <h2 id="overview-title" className="eyebrow">Explore MicepDev</h2>
        <div className="overview-grid">
          {overview.map((o) => (
            <Link key={o.to} to={o.to} className="overview-card">
              <span className="step-n">{o.n}</span>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
              <span className="overview-go" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>
      <Prototypes withHeading />
    </>
  );
}
