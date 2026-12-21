import { useEffect } from 'react';
import { useRouterState } from '@tanstack/react-router';

// Cards that rise in with a short stagger as they enter the viewport.
const cardSelector = `main :is(
  .problem-grid > div, .journey-step, .pricing-position, .change-row, .client-video-card,
  .team-grid > div, .community-points > article, .faq details, .expect-card, .contact-detail-card,
  .contact-reach > *, .contact-page ol > li, .revenue-tool, .consult-shell, .quiz-card,
  .story-grid article > p, .hero-assurance > div, .lab-brand-image, .guide-team-image, .story-team-image,
  .conversation-image, .contact-page form,
  .sl-card, .sl-plans, .sl-table, .sl-table tbody tr, .sl-faq-item, .sl-team-card,
  .sl-detail, .sl-next-copy ol > li, .sl-story-copy > p, .sl-story-photo, .sl-next-photo, .sl-range,
  .sl-callout, .sl-final-banner, .sl-close-card, .sl-stack, .sl-lab-image, .sl-head > p, .sl-note, .sl-stakes > p,
  .sl-guide-photo, .sl-guide-copy > p, .sl-guide-points, .sl-lab-steps > li
)`;

/** Scroll-driven heading, word and card reveals (ported from Ads That Converts). */
export function ScrollReveal() {
  const pathname = useRouterState({ select: state => state.location.pathname });

  useEffect(() => {
    // Links like /#revenue-calculator: re-align once layout settles after hydration.
    const target = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    const hashTimer = target ? window.setTimeout(() => target.scrollIntoView({ block: 'start' }), 400) : 0;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => window.clearTimeout(hashTimer);

    const observer = new IntersectionObserver(entries => {
      const revealedSiblings = new Map<Element, number>();
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        if (element.tagName === 'H2') {
          element.setAttribute('data-scroll-revealed', '');
          continue;
        }
        const parent = element.parentElement;
        if (!parent) continue;
        const index = revealedSiblings.get(parent) ?? 0;
        revealedSiblings.set(parent, index + 1);
        element.style.setProperty('--card-delay', `${Math.min(index, 4) * 110}ms`);
        element.setAttribute('data-card-revealed', '');
      }
    }, { rootMargin: '0px 0px -8% 0px' });

    // Words in each h2 go from faded and blurred to sharp as the heading moves up the screen.
    const groups = Array.from(document.querySelectorAll<HTMLElement>('main h2'))
      .map(element => ({ element, words: Array.from(element.querySelectorAll<HTMLElement>('.reveal-word')) }))
      .filter(group => group.words.length);
    groups.forEach(({ element }) => element.setAttribute('data-word-reveal', ''));
    let frame = 0;
    const paint = () => {
      frame = 0;
      const height = window.innerHeight;
      for (const { element, words } of groups) {
        const rect = element.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > height) continue;
        const progress = (height * .92 - rect.top) / (height * .38 + rect.height);
        words.forEach((word, index) => {
          const value = Math.min(1, Math.max(0, progress * (words.length + 1) - index));
          word.style.setProperty('--word-progress', value.toFixed(3));
        });
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    schedule();
    window.addEventListener('resize', schedule);
    if (groups.length) window.addEventListener('scroll', schedule, { passive: true });

    for (const heading of document.querySelectorAll('main h2:not([data-scroll-revealed])')) {
      if (heading.getBoundingClientRect().top >= window.innerHeight) observer.observe(heading);
    }
    // Cards already on screen at load stay put, so nothing flickers after hydration.
    for (const card of document.querySelectorAll(cardSelector)) {
      if (!card.hasAttribute('data-card-revealed') && card.getBoundingClientRect().top >= window.innerHeight * .92) observer.observe(card);
    }

    return () => {
      window.clearTimeout(hashTimer);
      observer.disconnect();
      window.removeEventListener('resize', schedule);
      window.removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
      groups.forEach(({ element }) => element.removeAttribute('data-word-reveal'));
    };
  }, [pathname]);

  return null;
}
