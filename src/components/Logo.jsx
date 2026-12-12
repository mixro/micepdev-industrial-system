// Official MicepDev logo (public/images/brand/).
// variant "dark": dark wordmark for light backgrounds; "white": for dark backgrounds.
export default function Logo({ variant = 'dark' }) {
  const src = variant === 'white' ? '/images/brand/micepdev-logo-white.png' : '/images/brand/micepdev-logo.png';
  return (
    <a className="logo" href="#top" aria-label="MicepDev home">
      <img src={src} alt="MicepDev" width="144" height="28" />
    </a>
  );
}
