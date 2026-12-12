const students = [
  ['Too little lab equipment.', 'One substation trainer shared by a whole class means most students never operate it.'],
  ['Fear of damage.', 'Nobody may cause a fault on real gear, so faults are learned from slides.'],
  ['Watch-only field visits.', 'Students see a plant for a day but cannot press a button.'],
  ['Heavy software.', 'Tools like MATLAB need 8 GB of RAM, more than most student laptops have.'],
];

const industry = [
  ['Testing is risky.', 'Trying a switching plan or a new load on live equipment can cause outages and damage.'],
  ['Knowledge is locked in.', "SCADA and ETAP sit with a few specialists; planning, finance and management can't see the system."],
  ['Operator training needs the plant.', 'New staff learn on the job, on the real system.'],
  ['Maintenance is reactive.', 'Failures are found when they happen, not before.'],
];

function Points({ items }) {
  return (
    <ol className="points">
      {items.map(([bold, rest]) => (
        <li key={bold}>
          <span><b>{bold}</b> {rest}</span>
        </li>
      ))}
    </ol>
  );
}

export default function Problem() {
  return (
    <section id="problem" className="problem">
      <div className="wrap section">
        <div className="eyebrow">The problem</div>
        <h2 className="h2">Engineers learn and decide on systems they are never allowed to touch.</h2>
        <div className="two-col">
          <div className="panel">
            <h3 className="panel-label">Engineering students</h3>
            <Points items={students} />
          </div>
          <div className="panel dark">
            <h3 className="panel-label">Industry</h3>
            <Points items={industry} />
          </div>
        </div>
      </div>
    </section>
  );
}
