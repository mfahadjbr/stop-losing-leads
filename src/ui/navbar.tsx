import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouterState } from '@tanstack/react-router';
import type { IconType } from 'react-icons';
import { LuArrowRight, LuArrowUpRight, LuCalculator, LuCalendarDays, LuChevronDown, LuListChecks, LuMenu, LuRoute, LuX } from 'react-icons/lu';
import { RollingLabel } from './motion-text';

type MenuLink = { label: string; href: string; icon?: IconType; note?: string };
type NavItem = { label: string; href?: string; submenu?: MenuLink[] };

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Our Story', href: '/our-story' },
  { label: 'Business Lab', href: '/business-lab' },
  { label: 'Tools', submenu: [
    { label: 'Leak Quiz', href: '/quiz', icon: LuListChecks, note: 'Find your leak in 30 seconds' },
    { label: 'Calculator', href: '/#revenue-calculator', icon: LuCalculator, note: 'See what slips away each month' },
    { label: 'How It Works', href: '/#how-it-works', icon: LuRoute, note: 'Three simple steps' },
  ] },
  { label: 'Contact', href: '/contact' },
];

const bookLabel = 'Book a Call';

function MenuLinks({ links, pathname, onNavigate }: { links: MenuLink[]; pathname: string; onNavigate: () => void }) {
  return <>{links.map(({ href, label, icon: Icon, note }) => (
    <a key={href} href={href} aria-current={pathname === href ? 'page' : undefined} onClick={onNavigate}>
      {Icon && <span className="menu-icon"><Icon size={17} aria-hidden="true" /></span>}
      <span className="menu-text"><b>{label}</b>{note && <small>{note}</small>}</span>
    </a>
  ))}</>;
}

export function Navbar() {
  const pathname = useRouterState({ select: state => state.location.pathname });
  const activeSection = navItems.find(item => item.submenu?.some(link => link.href === pathname))?.label;
  const bookCurrent = pathname === '/book' ? 'page' : undefined;
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [desktopSection, setDesktopSection] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 50);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') closeMenu(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  function closeMenu() {
    setMobileSection(null);
    setDesktopSection(null);
    setMenuOpen(false);
  }

  return <div className="navbar-container">
    <motion.header className={'navbar' + (isScrolled ? ' is-scrolled' : '')} initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
      <a className="brand" href="/" aria-label="Stop Losing Leads HQ home">
        <img src="/assets/logo-nav.webp" alt="Stop Losing Leads HQ" width={640} height={292} />
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map(item => {
          if (!item.submenu) {
            return <a key={item.label} href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>{item.label}</a>;
          }
          const expanded = desktopSection === item.label;
          const menuId = 'desktop-' + item.label.toLowerCase().replaceAll(' ', '-');
          return <div className="nav-dropdown" key={item.label}
            onPointerEnter={event => { if (event.pointerType === 'mouse') setDesktopSection(item.label); }}
            onPointerLeave={event => { if (event.pointerType === 'mouse') setDesktopSection(null); }}
            onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setDesktopSection(null); }}
            onKeyDown={event => {
              if (event.key === 'Escape') {
                setDesktopSection(null);
                event.currentTarget.querySelector('button')?.focus();
              }
            }}>
            <button className="nav-dropdown-trigger" data-active={activeSection === item.label} type="button"
              aria-expanded={expanded} aria-controls={menuId}
              onClick={event => {
                const hoverClick = event.detail > 0 && window.matchMedia('(hover: hover)').matches;
                setDesktopSection(expanded && !hoverClick ? null : item.label);
              }}>
              {item.label}<LuChevronDown size={14} aria-hidden="true" />
            </button>
            <div className="nav-dropdown-menu" id={menuId} hidden={!expanded}>
              <MenuLinks links={item.submenu} pathname={pathname} onNavigate={closeMenu} />
            </div>
          </div>;
        })}
      </nav>
      <a className="nav-cta bubble-effect-btn" href="/book" aria-current={bookCurrent}>
        <LuCalendarDays size={16} aria-hidden="true" /><RollingLabel>{bookLabel}</RollingLabel>
      </a>
      <button className="menu-toggle bubble-effect-btn" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={menuOpen ? closeMenu : () => setMenuOpen(true)}>
        <RollingLabel>{menuOpen ? <LuX size={22} /> : <LuMenu size={22} />}</RollingLabel>
      </button>
    </motion.header>
    <AnimatePresence>
      {menuOpen && <motion.nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation"
        initial={{ opacity: 0, height: 0, y: -8 }} animate={{ opacity: 1, height: 'auto', y: 0 }} exit={{ opacity: 0, height: 0, y: -8 }} transition={{ duration: .22 }}>
        {navItems.map(item => <div className="mobile-nav-group" key={item.label}>
          {item.submenu ? (
            <button className="mobile-nav-service-trigger" type="button" data-active={activeSection === item.label}
              aria-expanded={mobileSection === item.label} onClick={() => setMobileSection(open => open === item.label ? null : item.label)}>
              <RollingLabel>{item.label}</RollingLabel>
              <LuChevronDown className={mobileSection === item.label ? 'is-open' : ''} size={17} aria-hidden="true" />
            </button>
          ) : <a href={item.href} aria-current={pathname === item.href ? 'page' : undefined} onClick={closeMenu}>{item.label}<LuArrowRight size={15} aria-hidden="true" /></a>}
          {item.submenu && mobileSection === item.label && <div className="mobile-nav-submenu">
            <MenuLinks links={item.submenu} pathname={pathname} onNavigate={closeMenu} />
          </div>}
        </div>)}
        <a className="mobile-call bubble-effect-btn" href="/book" aria-current={bookCurrent} onClick={closeMenu}>
          <LuCalendarDays size={16} aria-hidden="true" /><RollingLabel>{bookLabel}</RollingLabel><LuArrowUpRight className="cta-arrow" size={16} aria-hidden="true" />
        </a>
      </motion.nav>}
    </AnimatePresence>
  </div>;
}
