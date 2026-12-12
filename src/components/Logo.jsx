// MicepDev mark: one tall bar and two stacked squares, in brand orange.
export function Mark({ className = 'mark' }) {
  return (
    <span className={className} aria-hidden="true">
      <i />
      <span>
        <i />
        <i />
      </span>
    </span>
  );
}

export default function Logo() {
  return (
    <a className="logo" href="#top" aria-label="MicepDev home">
      <Mark />
      <span className="logo-word">MicepDev</span>
    </a>
  );
}
