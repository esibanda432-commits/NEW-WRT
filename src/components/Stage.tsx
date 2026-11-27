import { useMemo } from 'react';
import devs from '../assets/devs.webp';
import team from '../assets/team.webp';
import markWhite from '../assets/wrt-mark-white.png';
import Nordic from './Nordic';
import { IconSvg } from './BigIcon';
import { rng } from './nordic';
import type { PanelId } from '../data/content';

const ticker = ['Custom software development', 'AI solutions & automation', 'Engineering teams', 'QA & testing', 'Product strategy', 'Enterprise modernization'];

function Cluster({ side, img, title, sub, icons }: { side: 'l' | 'r'; img: string; title: string; sub: string; icons: [PanelId, PanelId] }) {
  return (
    <div className={`cl cl-${side}`}>
      <span className="cl-frame f1" /><span className="cl-frame f2" />
      <figure className="cl-photo">
        <img src={img} alt="" draggable={false} />
        <figcaption><b>{title}</b><small>{sub}</small></figcaption>
      </figure>
      <span className="cl-gem g1"><IconSvg id={icons[0]} sw={3} /></span>
      <span className="cl-gem g2"><IconSvg id={icons[1]} sw={3} /></span>
      <span className="cl-red" />
    </div>
  );
}

// Animated brand backdrop for the assistant band.
export default function Stage() {
  const floaters = useMemo(() => {
    const r = rng(5);
    return Array.from({ length: 16 }, (_, i) => ({
      left: `${(r() * 100).toFixed(1)}%`, top: `${(r() * 85).toFixed(1)}%`, size: 18 + Math.round(r() * 60),
      dur: `${(10 + r() * 14).toFixed(1)}s`, delay: `${(-r() * 20).toFixed(1)}s`, kind: i % 5 === 0 ? 'red' : i % 3 === 0 ? 'solid' : 'line',
    }));
  }, []);
  const line = [...ticker, ...ticker].map((t, i) => <span key={i}>{t}<i /></span>);
  return (
    <div className="stage" aria-hidden="true">
      <div className="stage-glow g1" /><div className="stage-glow g2" />
      <div className="stage-lines" />
      <Nordic variant="night" />
      <img className="stage-mark" src={markWhite} alt="" draggable={false} />
      {floaters.map((f, i) => (
        <span key={i} className={`fl ${f.kind}`} style={{ left: f.left, top: f.top, width: f.size, animationDuration: f.dur, animationDelay: f.delay }} />
      ))}
      <div className="stage-ticker"><div>{line}</div></div>
      <Cluster side="l" img={devs} title="Tomorrow ready." sub="AI, automation and engineering teams that deliver." icons={['insights', 'services']} />
      <Cluster side="r" img={team} title="People. Technology." sub="A more capable tomorrow." icons={['affiliates', 'careers']} />
    </div>
  );
}
