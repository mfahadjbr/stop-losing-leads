import { Children, cloneElement, isValidElement, type ReactNode } from 'react';

/** Hover label that rolls up to a copy of itself (ported from Ads That Converts). */
export function RollingLabel({ children, mobileLabel }: { children: ReactNode; mobileLabel?: string }) {
  if (mobileLabel) {
    return <>
      <span className="label-full"><RollingLabel>{children}</RollingLabel></span>
      <span className="label-short"><RollingLabel>{mobileLabel}</RollingLabel></span>
    </>;
  }
  return <span className="rolling-label">
    <span className="rolling-label-track">
      {children}
      {typeof children === 'string'
        ? <span className="rolling-label-copy" data-text={children} aria-hidden="true" />
        : <span className="rolling-label-copy" aria-hidden="true">{children}</span>}
    </span>
  </span>;
}

/** Splits headings into words so ScrollReveal can sharpen them as the page scrolls. */
export function RevealWords({ children }: { children: ReactNode }): ReactNode {
  return Children.map(children, (child): ReactNode => {
    if (typeof child === 'string') {
      return child.split(/(\s+)/).map((word, index) =>
        word.trim() ? <bdi className="reveal-word" key={index}>{word}</bdi> : word
      );
    }
    if (isValidElement<{ children?: ReactNode }>(child) && child.props.children) {
      return cloneElement(child, {}, <RevealWords>{child.props.children}</RevealWords>);
    }
    return child;
  });
}

/** Page titles fade in letter by letter on load. A plain copy keeps the real words for screen readers and search. */
export function RevealLetters({ children }: { children: ReactNode }) {
  let letterIndex = 0;
  function render(content: ReactNode): ReactNode {
    return Children.map(content, (child): ReactNode => {
      if (typeof child === 'string') {
        return child.split(/(\s+)/).map((word, index) => word.trim() ? (
          <bdi className="hero-headline-word" aria-hidden="true" key={index}>{Array.from(word, (letter, offset) => (
            <i className="hero-letter" key={offset} style={{ animationDelay: letterIndex++ * 17 + 'ms' }}>{letter}</i>
          ))}</bdi>
        ) : word);
      }
      if (isValidElement<{ children?: ReactNode }>(child) && child.props.children) {
        return cloneElement(child, {}, render(child.props.children));
      }
      return child;
    });
  }
  return <><span className="sr-only">{children}</span>{render(children)}</>;
}
