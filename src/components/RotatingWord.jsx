import { useEffect, useState } from 'react';

// Swaps through `words` with an upward swipe. An invisible copy of the
// longest word holds the space, so the line never jumps as words change.
export default function RotatingWord({ words, interval = 2600 }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  const prev = (index - 1 + words.length) % words.length;
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), '');

  return (
    <>
      <span className="sr-only">{words.join(', ')}</span>
      <span className="rotator" aria-hidden="true">
        <span className="rotator-sizer">{longest}</span>
        {words.map((w, i) => (
          <span key={w} className={`rotator-word${i === index ? ' is-in' : i === prev ? ' is-out' : ''}`}>
            {w}
          </span>
        ))}
      </span>
    </>
  );
}
