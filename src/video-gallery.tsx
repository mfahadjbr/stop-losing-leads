import { useEffect, useRef, useState } from 'react';
import { LuArrowLeft, LuArrowRight, LuPlay, LuX } from 'react-icons/lu';
import { ActionButton } from './ui/buttons';
import { RevealWords } from './ui/motion-text';

const ids = ['Y81b-ZFxWoY', 'k_0uYRxxKpA', 'IH9EbIdV3bc', 'zRh2hzJaARs', 'tJ9m_3EVOoc', 'wMO_tKKo-mo', 'BqQmhQK8EG0'];

function place(offset: number) {
  if (offset === 0) return 'is-center';
  if (offset === -1) return 'is-left';
  if (offset === 1) return 'is-right';
  return offset < 0 ? 'is-far-left' : 'is-far-right';
}

/** Three Business Lab clips in a stack. The middle one sits in front and the stack turns every three seconds. */
export function Videos() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState<string | null>(null);
  const section = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const count = ids.length;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .2 });
    if (section.current) observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || playing || reduced || !visible) return;
    const timer = window.setTimeout(() => { if (!document.hidden) setActive(i => (i + 1) % count); }, 3000);
    return () => window.clearTimeout(timer);
  }, [paused, playing, visible, active, count]);

  useEffect(() => {
    if (!playing) return;
    const prior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setPlaying(null); };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prior; document.removeEventListener('keydown', onKey); trigger.current?.focus(); };
  }, [playing]);

  const go = (step: number) => setActive(i => (i + step + count) % count);

  return <section className="sl-section sl-videos" ref={section} aria-labelledby="videos-title">
    <div className="sl-head">
      <span className="eyebrow">Inside The Business Lab</span>
      <h2 id="videos-title"><RevealWords>Mic drop moments <em>from The Business Lab.</em></RevealWords></h2>
      <p>Real owners and real conversations from our sessions.</p>
    </div>
    <div className="sl-stack" aria-roledescription="carousel" aria-label="Business Lab videos"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setPaused(false); }}>
      {ids.map((id, n) => {
        let offset = (n - active + count) % count;
        if (offset > count / 2) offset -= count;
        const pos = place(offset);
        const front = pos === 'is-center';
        const shown = Math.abs(offset) <= 1;
        return <article key={id} className={'sl-video-card ' + pos} aria-hidden={!shown || undefined}
          onClick={() => { if (!front && shown) setActive(n); }}>
          <img src={'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'} alt="" loading="lazy" width={480} height={360} />
          <div className="sl-video-body">
            <span className="sl-video-kicker">Moment {n + 1}</span>
            <h3>Inside The Business Lab</h3>
            <p>Owners talking through real leaks and real fixes.</p>
            <button type="button" className="sl-video-watch" tabIndex={front ? undefined : -1} aria-label={'Play Business Lab moment ' + (n + 1)}
              onClick={event => { if (!front) return; trigger.current = event.currentTarget; setPlaying(id); }}>
              <LuPlay aria-hidden="true" />Watch now
            </button>
          </div>
        </article>;
      })}
    </div>
    <div className="sl-track-controls">
      <button type="button" aria-label="Previous video" onClick={() => go(-1)}><LuArrowLeft aria-hidden="true" /></button>
      <button type="button" aria-label="Next video" onClick={() => go(1)}><LuArrowRight aria-hidden="true" /></button>
    </div>
    <div className="sl-center"><ActionButton href="https://www.youtube.com/@stoplosingleadshq" variant="secondary" target="_blank" icon={null}>Watch more on YouTube</ActionButton></div>
    {playing && <div className="modal video-dialog" role="dialog" aria-modal="true" aria-label="Business Lab video" onClick={() => setPlaying(null)}>
      <button autoFocus className="close" aria-label="Close video" onClick={() => setPlaying(null)}><LuX /></button>
      <iframe src={'https://www.youtube-nocookie.com/embed/' + playing + '?autoplay=1'} title="Business Lab video" allow="autoplay; encrypted-media; fullscreen" allowFullScreen onClick={event => event.stopPropagation()} />
      <a href={'https://www.youtube.com/shorts/' + playing}>Watch on YouTube</a>
    </div>}
  </section>;
}
