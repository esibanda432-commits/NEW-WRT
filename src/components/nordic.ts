// Deterministic helpers for the angular "Nordic" ridge lines (same geometry every load).
export function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Jagged ridge on a 1000x200 canvas. `rise` makes the peaks climb towards the right.
export function ridge(seed: number, amp: number, rise: number, step = 38) {
  const r = rng(seed);
  const pts: string[] = [];
  let up = true;
  for (let x = -step; x <= 1000 + step; x += step) {
    const k = Math.min(1, Math.max(0, x / 1000));
    const h = amp * (0.3 + 0.7 * r()) * (1 - rise + rise * k);
    pts.push(`${x} ${(200 - h * (up ? 1 : 0.38)).toFixed(1)}`);
    up = !up;
  }
  return `M-${step} 200 L${pts.join(' L')} L${1000 + step} 200 Z`;
}
