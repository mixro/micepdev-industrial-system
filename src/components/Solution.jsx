const offers = [
  {
    tag: 'For education',
    title: 'Virtual Engineering Lab',
    points: [
      'Every student operates the system, not just watches',
      'Cause faults on purpose and see what happens, safely',
      'No code; runs on low-spec laptops and phones',
    ],
  },
  {
    tag: 'For industry',
    title: 'Industrial Digital Twin',
    points: [
      'Run what-if scenarios without touching real equipment',
      'Train operators before they reach the control room',
      'Read-only, role-based views for every department; works beside SCADA, ETAP and MATLAB',
    ],
  },
];

export default function Solution() {
  return (
    <section id="solution" className="wrap section">
      <div className="eyebrow">What MicepDev builds</div>
      <h2 className="h2">
        One simulation engine. <span className="accent-text">Two products.</span>
      </h2>
      <p className="lead">
        Each twin copies the real structure and components of a real system, runs on simulated data, and opens in any
        browser.
      </p>
      <div className="two-col offers">
        {offers.map((o) => (
          <div className="offer" key={o.title}>
            <div className="eyebrow">{o.tag}</div>
            <h3>{o.title}</h3>
            <ul>
              {o.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
