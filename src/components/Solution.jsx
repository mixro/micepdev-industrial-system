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
    <section className="wrap section">
      <div className="two-col flush">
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
