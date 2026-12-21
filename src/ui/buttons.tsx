import type { ReactNode } from 'react';
import { LuArrowUpRight } from 'react-icons/lu';
import { RollingLabel } from './motion-text';

/** Ads That Converts button: shimmer sweep, rolling label and a plain arrow that lifts on hover. */
export function ActionButton({ href, children, className = '', variant = 'primary', icon = <LuArrowUpRight aria-hidden="true" />, lead, target }: {
  href: string;
  children: string;
  className?: string;
  variant?: 'primary' | 'secondary';
  icon?: ReactNode | null;
  lead?: ReactNode;
  target?: string;
}) {
  return <a className={'button bubble-effect-btn sl-btn sl-btn-' + variant + ' ' + className} href={href}
    target={target} rel={target ? 'noreferrer' : undefined}>
    {lead && <span className="button-lead">{lead}</span>}
    <RollingLabel>{children}</RollingLabel>
    {icon && <span className="button-arrow">{icon}</span>}
  </a>;
}

export const BookButton = ({ className = '', label = 'Book My Lead Leak Diagnostic' }: { className?: string; label?: string }) =>
  <ActionButton href="/book" className={className} icon={null}>{label}</ActionButton>;
