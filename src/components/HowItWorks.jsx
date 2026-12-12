const steps = [
  ['Model the real system', 'Single-line diagrams, equipment and layout taken from how the system is really built.'],
  ['Simulate its behaviour', 'Load flow, faults, alarms and process dynamics run live in the browser.'],
  ['Open it anywhere', 'A link is all a student, operator or manager needs. Nothing to install.'],
];

export default function HowItWorks() {
  return (
    <section className="wrap section how how-flush" aria-labelledby="how-title">
      <h2 id="how-title" className="eyebrow">How a twin is made</h2>
      <div className="steps">
        {steps.map(([title, text], i) => (
          <div className="step" key={title}>
            <span className="step-n">{String(i + 1).padStart(2, '0')}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
