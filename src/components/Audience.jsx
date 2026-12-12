import { contact } from '../data/site.js';

const mail = (subject) => `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;

export default function Audience() {
  return (
    <section id="audience" className="wrap audience" aria-label="Universities and industry">
      <div className="two-col audience-grid">
        <div className="cta-card">
          <h2>For universities</h2>
          <p>Pilot a virtual lab with one course. We set it up around your syllabus.</p>
          <a className="btn btn-dark" href={mail('Virtual lab pilot')}>Request a lab pilot</a>
        </div>
        <div className="cta-card orange">
          <h2>For industry</h2>
          <p>A read-only twin of one substation, feeder or line, built on your layout.</p>
          <a className="btn btn-white" href={mail('Industrial digital twin pilot')}>Talk to us about a pilot</a>
        </div>
      </div>
    </section>
  );
}
