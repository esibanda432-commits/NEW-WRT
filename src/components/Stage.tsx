import { useState } from 'react';
import markWhite from '../assets/wrt-mark-white.png';
import Nordic from './Nordic';
import { IconSvg } from './BigIcon';
import type { PanelId } from '../data/content';

// Free-to-use Unsplash photographs, loaded from Unsplash's image CDN.
const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&crop=entropy&w=760&h=760&q=85`;

function Cluster({ side, src, title, sub, n, label, icon }: { side: 'l' | 'r'; src: string; title: string; sub: string; n: string; label: string; icon: PanelId }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`cl cl-${side}`}>
      <span className="cl-frame f1" /><span className="cl-frame f2" />
      {failed ? (
        <div className="cl-main"><b>{n}</b><span>{label}</span></div>
      ) : (
        <figure className="cl-photo">
          <img src={src} alt="" draggable={false} onError={() => setFailed(true)} referrerPolicy="no-referrer" />
          <figcaption><b>{title}</b><small>{sub}</small></figcaption>
        </figure>
      )}
      <span className="cl-gem g1"><IconSvg id={icon} sw={2.4} /></span>
      <span className="cl-chip" />
    </div>
  );
}

// Calm, animated brand backdrop for the assistant band.
export default function Stage() {
  return (
    <div className="stage" aria-hidden="true">
      <div className="stage-glow g1" /><div className="stage-glow g2" />
      <div className="stage-lines" />
      <Nordic variant="night" />
      <img className="stage-mark" src={markWhite} alt="" draggable={false} />
      <Cluster side="l" src={photo('photo-1629904853893-c2c8981a1dc5')} title="Engineering teams." sub="Software built to last." n="07" label="Sectors served" icon="services" />
      <Cluster side="r" src={photo('photo-1586528116022-aeda1613c63d')} title="Real industries." sub="Complex problems. Lasting solutions." n="06" label="Disciplines" icon="industries" />
    </div>
  );
}
