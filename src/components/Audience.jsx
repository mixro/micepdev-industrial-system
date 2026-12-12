import { Link } from 'react-router-dom';

export default function Audience() {
  return (
    <section className="wrap section audience" aria-label="Universities and industry">
      <div className="two-col audience-grid">
        <div className="cta-card">
          <h2>For universities</h2>
          <p>Pilot a virtual lab with one course. We set it up around your syllabus.</p>
          <Link className="btn btn-dark" to="/book-demo?type=university">Request a lab pilot</Link>
        </div>
        <div className="cta-card orange">
          <h2>For industry</h2>
          <p>A read-only twin of one substation, feeder or line, built on your layout.</p>
          <Link className="btn btn-white" to="/book-demo?type=industry">Talk to us about a pilot</Link>
        </div>
      </div>
    </section>
  );
}
