import { Link } from 'react-router-dom';

export default function NextPage({ to, label }) {
  return (
    <div className="wrap next-page">
      <Link to={to} className="next-link">
        <span className="eyebrow">Next</span>
        <span className="next-title">{label} <span aria-hidden="true">→</span></span>
      </Link>
    </div>
  );
}
