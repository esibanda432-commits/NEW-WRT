import type { PanelId } from '../data/content';

// Clean line icons on a 64 grid. Each one pictures what its section is about.
const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;

// Cog: 8 trapezoid teeth around a hub.
function cog() {
  const R0 = 18, R1 = 25, pts: string[] = [];
  const p = (r: number, deg: number) => `${(32 + r * Math.cos((deg * Math.PI) / 180)).toFixed(2)} ${(32 + r * Math.sin((deg * Math.PI) / 180)).toFixed(2)}`;
  for (let k = 0; k < 8; k++) {
    const a = k * 45;
    pts.push(`${k ? 'L' : 'M'}${p(R0, a - 13)} L${p(R1, a - 8)} L${p(R1, a + 8)} L${p(R0, a + 13)}`);
  }
  return pts.join(' ') + ' Z';
}

// A chain link: a pill whose axis runs from (x1,y1) to (x2,y2).
function pill(x1: number, y1: number, x2: number, y2: number, r: number) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = (-dy / L) * r, ny = (dx / L) * r;
  const f = (n: number) => n.toFixed(2);
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`;
}

export const iconPaths: Record<PanelId, string[]> = {
  // Services: a cog
  services: [cog(), circle(32, 32, 7)],
  // Case studies: a report with a bar chart
  work: ['M14 6 H38 L50 18 V58 H14 Z', 'M38 6 V18 H50', 'M22 50 V42', 'M30 50 V32', 'M38 50 V38', 'M20 51 H42'],
  // About us: a team of three
  about: [circle(32, 20, 8), 'M16 56 C16 44 23 37 32 37 C41 37 48 44 48 56 Z', circle(13, 27, 5), 'M3 50 C3 42 7 37 13 37', circle(51, 27, 5), 'M61 50 C61 42 57 37 51 37'],
  // Speak with us: a speech bubble
  contact: ['M8 12 H56 V42 H30 L18 54 V42 H8 Z', 'M18 22 H46', 'M18 31 H36'],
  // Industries: a factory
  industries: ['M6 56 V32 L20 40 V32 L34 40 V32 L48 40 V10 H58 V56 Z', 'M14 48 H18', 'M28 48 H32', 'M42 48 H46', 'M50 20 H54'],
  // Insights: a light bulb
  insights: ['M32 6 A17 17 0 0 1 43 36 C41 38 40 41 40 45 H24 C24 41 23 38 21 36 A17 17 0 0 1 32 6 Z', 'M25 51 H39', 'M28 57 H36'],
  // Careers: a briefcase
  careers: ['M6 20 H58 V54 H6 Z', 'M23 20 V12 H41 V20', 'M6 36 H58', 'M28 32 V40 H36 V32 Z'],
  // Partner with us: two linked chain links
  affiliates: [pill(14, 50, 30, 34, 8), pill(34, 30, 50, 14, 8), 'M26 38 L38 26'],
};

export function IconSvg({ id, sw = 2 }: { id: PanelId; sw?: number }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
      {iconPaths[id].map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

export default function BigIcon({ id }: { id: PanelId }) {
  return <span className="cf-big" aria-hidden="true"><IconSvg id={id} sw={2.7} /></span>;
}
