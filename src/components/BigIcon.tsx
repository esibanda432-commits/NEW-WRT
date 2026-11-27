import type { PanelId } from '../data/content';

// Large line icons on a 120 grid, built from the logo's diamond geometry.
export const iconPaths: Record<PanelId, string[]> = {
  services: ['M60 14 L104 44 L60 74 L16 44 Z', 'M16 62 L60 92 L104 62', 'M16 80 L60 110 L104 80'],
  work: ['M12 104 H108', 'M24 104 V74 H42 V104', 'M52 104 V50 H70 V104', 'M80 104 V30 H98 V104', 'M22 54 L48 36 L68 42 L96 14', 'M84 14 H96 V26'],
  about: ['M60 8 L112 60 L60 112 L8 60 Z', 'M60 30 L90 60 L60 90 L30 60 Z', 'M60 8 V112'],
  contact: ['M12 28 H108 V94 H12 Z', 'M12 28 L60 66 L108 28', 'M12 94 L44 62', 'M108 94 L76 62'],
  industries: ['M10 106 V58 L38 76 V58 L66 76 V58 L94 76 V22 H110 V106 Z', 'M22 92 H30', 'M46 92 H54', 'M74 92 H82', 'M96 40 H108'],
  insights: ['M60 12 A32 32 0 0 1 80 68 C76 72 74 76 74 84 H46 C46 76 44 72 40 68 A32 32 0 0 1 60 12 Z', 'M48 96 H72', 'M53 108 H67', 'M60 30 V52', 'M50 42 H70'],
  careers: ['M12 38 H108 V100 H12 Z', 'M44 38 V22 H76 V38', 'M12 68 H108', 'M54 62 V74 H66 V62'],
  affiliates: ['M40 30 L70 60 L40 90 L10 60 Z', 'M80 30 L110 60 L80 90 L50 60 Z', 'M60 14 V24', 'M60 96 V106'],
};

export function IconSvg({ id, sw = 2 }: { id: PanelId; sw?: number }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
      {iconPaths[id].map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

// Hero icon on each Explore card: framed by diamond rings, glowing, kept clear of the text.
export default function BigIcon({ id }: { id: PanelId }) {
  return (
    <span className="cf-big" aria-hidden="true">
      <i className="ring r1" /><i className="ring r2" /><i className="ring r3" />
      <span className="glyph"><IconSvg id={id} sw={2.2} /></span>
    </span>
  );
}
