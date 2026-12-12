import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';

export default function NotFound() {
  return (
    <>
      <PageHeader eyebrow="Page not found" title="This page doesn't exist." />
      <div className="wrap section">
        <Link className="btn btn-primary" to="/">Back to the homepage</Link>
      </div>
    </>
  );
}
