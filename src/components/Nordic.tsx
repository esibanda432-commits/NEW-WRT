import { useMemo } from 'react';
import { ridge } from './nordic';

// Moving Nordic landscape: aurora, drifting cloud banks, layered ridges and falling snow.
export default function Nordic({ variant = 'day' }: { variant?: 'day' | 'night' }) {
  const paths = useMemo(() => [ridge(7, 150, .78), ridge(21, 124, .7), ridge(42, 98, .55)], []);
  return (
    <div className={`nd nd-${variant}`} aria-hidden="true">
      <div className="nd-aurora a1" /><div className="nd-aurora a2" />
      <div className="nd-sun" />
      <div className="nd-cloud c1" /><div className="nd-cloud c2" /><div className="nd-cloud c3" />
      {paths.map((d, i) => (
        <svg key={i} className={`nd-r r${i + 1}`} viewBox="0 0 1000 200" preserveAspectRatio="none">
          <path d={d} />
        </svg>
      ))}
      <div className="nd-mist" />
    </div>
  );
}
