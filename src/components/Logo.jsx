// Official MicepDev logo (public/images/brand/).
// variant "dark": dark wordmark for light backgrounds; "white": for dark backgrounds.
import { Link } from 'react-router-dom';

export default function Logo({ variant = 'dark' }) {
  const src = variant === 'white' ? '/images/brand/micepdev-logo-white.png' : '/images/brand/micepdev-logo.png';
  return (
    <Link className="logo" to="/" aria-label="MicepDev home">
      <img src={src} alt="MicepDev" width="144" height="28" />
    </Link>
  );
}
