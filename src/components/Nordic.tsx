import { useMemo } from 'react';
import { ridge, rng } from './nordic';

// Moving Nordic landscape: aurora, drifting cloud banks, layered ridges and falling snow.
export default function Nordic({ variant = 'day' }: { variant?: 'day' | 'night' }) {
  const paths = useMemo(() => [ridge(7, 150, .78), ridge(21, 124, .7), ridge(42, 98, .55)], []);
  const flakes = useMemo(() => {
    const r = rng(99);
    return Array.from({ length: 26 }, () => ({
      left: `${(r() * 100).toFixed(1)}%`, size: 4 + Math.round(r() * 7),
      dur: `${(14 + r() * 18).toFixed(1)}s`, delay: `${(-r() * 30).toFixed(1)}s`, sway: `${(r() * 40 - 20).toFixed(0)}px`,
    }));
  }, []);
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
      <div className="nd-snow">
        {flakes.map((f, i) => (
          <i key={i} style={{ left: f.left, width: f.size, height: f.size, animationDuration: f.dur, animationDelay: f.delay, ['--sway' as string]: f.sway }} />
        ))}
      </div>
    </div>
  );
}
