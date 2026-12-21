import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { brief } from './brief-content';
import { LuCalendarCheck2, LuCalendarDays, LuCheck, LuMessageSquare, LuPhone } from 'react-icons/lu';
import { ActionButton, BookButton } from './ui/buttons';
import { RevealLetters, RevealWords } from './ui/motion-text';

export function Hero() {
  return <section className="sl-hero sl-home-hero" aria-labelledby="hero-title">
    <div className="sl-hero-inner">
      <span className="sl-badge">Follow up for service businesses</span>
      <h1 id="hero-title">
        <span className="sl-wide"><RevealLetters>You already paid for the lead. <span className="accent">Let's make sure somebody answers it.</span></RevealLetters></span>
        <span className="sl-narrow"><RevealLetters>You paid for the lead <span className="accent">We make sure it gets answered</span></RevealLetters></span>
      </h1>
      <p className="sl-hero-lede"><span className="sl-wide">{brief.hero.body}</span><span className="sl-narrow">We build and run the follow up that answers every lead in seconds so you book more jobs</span></p>
      <p className="sl-hero-terms">You do the work. We handle the follow up.</p>
      <div className="sl-hero-actions">
        <ActionButton href="/book" icon={null}>Book a Call</ActionButton>
        <ActionButton href="/quiz" variant="secondary" icon={null}>Take the Quiz</ActionButton>
      </div>
      <ul className="sl-hero-points" aria-label="How we work">
        {['Built for you', 'Run by us', 'Owned by you'].map(point => <li key={point}><span><LuCheck aria-hidden="true" /></span>{point}</li>)}
      </ul>
    </div>
  </section>;
}

/* The rising path: points in a 1000 by 440 box. Steps sit on points 1, 3 and 6. */
const pathPoints: [number, number][] = [[0, 318], [90, 390], [250, 345], [410, 285], [540, 300], [640, 215], [740, 110], [860, 16], [960, 44], [1000, 76]];
const stepPoints = [1, 3, 6];
const stepIcons = [LuPhone, LuMessageSquare, LuCalendarCheck2];

function smoothPath(points: [number, number][]) {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i], p1 = points[i], p2 = points[i + 1], p3 = points[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}
const curve = smoothPath(pathPoints);

export function Plan() {
  const stage = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setDrawn(true); observer.disconnect(); } }, { threshold: .25 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <section id="how-it-works" className="sl-section sl-plan">
    <div className="sl-head">
      <span className="eyebrow">A clear path forward</span>
      <h2><RevealWords>Here's how <em>it works.</em></RevealWords></h2>
      <p>Three steps. We do the heavy lifting.</p>
    </div>
    <div ref={stage} className={'sl-curve' + (drawn ? ' is-drawn' : '')}>
      <svg className="sl-curve-line" viewBox="0 0 1000 440" aria-hidden="true">
        <defs><linearGradient id="sl-curve-gradient" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#0d9488" /><stop offset=".55" stopColor="#14b8a6" /><stop offset="1" stopColor="#5eead4" /></linearGradient></defs>
        <path className="sl-curve-glow" d={curve} pathLength={1} />
        <path className="sl-curve-path" d={curve} pathLength={1} />
      </svg>
      <ol className="sl-curve-steps">
        {brief.steps.map((step, i) => {
          const Icon = stepIcons[i];
          const [x, y] = pathPoints[stepPoints[i]];
          return <li key={step.title} className="sl-curve-step" style={{ '--x': x / 10 + '%', '--y': (y / 440) * 100 + '%', '--i': i } as CSSProperties}>
            <span className="sl-curve-node"><Icon aria-hidden="true" /></span>
            <div className="sl-curve-copy">
              <span className="sl-curve-num" aria-hidden="true">0{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          </li>;
        })}
      </ol>
    </div>
    <div className="sl-center"><ActionButton href="/book" icon={null} lead={<LuCalendarDays aria-hidden="true" />}>Book a Free Call</ActionButton></div>
  </section>;
}

export function FinalCTA() {
  return <section className="sl-section sl-final">
    <div className="sl-final-banner">
      <div className="sl-final-copy">
        <span className="eyebrow sl-final-pill"><span className="sl-long">Get back to your business and your evenings</span><span className="sl-short">Get your evenings back</span></span>
        <h2><RevealWords>Let's find <em>your leak.</em></RevealWords></h2>
        <p>{brief.final.body}</p>
        <BookButton />
        <small>Every good plan starts with a conversation.</small>
      </div>
    </div>
  </section>;
}
