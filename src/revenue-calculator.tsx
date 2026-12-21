import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { LuCalendarCheck2, LuCheck, LuChevronDown, LuPhoneMissed, LuSlidersHorizontal, LuTimerOff, LuArchive } from 'react-icons/lu';
import { RevealWords, RollingLabel } from './ui/motion-text';

// Each leak from the Lead Leak Quiz, with the count the owner enters for it.
const leaks = [
  { id: 'speed', name: 'Speed leak', note: 'Missed calls and slow replies', icon: LuPhoneMissed, count: 'Missed or late leads per month', defaultCount: 40, months: 12, period: 'Over 12 months' },
  { id: 'follow', name: 'Follow up leak', note: 'Leads that go quiet', icon: LuTimerOff, count: 'Leads that go quiet each month', defaultCount: 30, months: 12, period: 'Over 12 months' },
  { id: 'database', name: 'Database leak', note: 'Old contacts sitting untouched', icon: LuArchive, count: 'Past customers and old contacts', defaultCount: 800, months: 1, period: 'Spread over 3 months' },
] as const;

const dollars = (value: number, decimals = 0) => value.toLocaleString('en-US', {
  style: 'currency', currency: 'USD', minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: false,
});

export function RevenueCalculator() {
  const [leakId, setLeakId] = useState<(typeof leaks)[number]['id']>('speed');
  const leak = leaks.find(item => item.id === leakId) ?? leaks[0];
  const [count, setCount] = useState(String(leak.defaultCount));
  const [share, setShare] = useState(10);
  const [value, setValue] = useState('500');
  const leads = Number(count);
  const price = Number(value);
  const validCount = Number.isInteger(leads) && leads >= 1 && leads <= 50000;
  const validPrice = Number.isFinite(price) && price >= 25 && price <= 100000;
  const valid = validCount && validPrice;
  const jobs = Math.round(leads * share / 100);
  const revenue = jobs * price;
  const monthly = leak.id === 'database';
  const spread = monthly ? dollars(revenue / 3) + '/mo' : dollars(revenue * leak.months);

  return <section className="section revenue-section" id="revenue-calculator" aria-labelledby="revenue-title">
    <div className="section-heading">
      <span className="eyebrow">Leak calculator</span>
      <h2 id="revenue-title"><RevealWords>Estimate How Much Revenue Is <em>Slipping Through Your Leak</em></RevealWords></h2>
      <p>See what winning back a few leads could mean for your business. Try your own numbers.</p>
    </div>
    <div className="revenue-tool">
      <div className="revenue-controls">
        <div className="revenue-panel-title"><LuSlidersHorizontal size={22} aria-hidden="true" /><h3>Your business numbers</h3></div>
        <p>Choose the leak you want to check. Then put in your own numbers below.</p>
        <span className="sl-field-label" id="leak-type-label">Which leak are you checking?</span>
        <LeakSelect value={leakId} onChange={id => {
          const next = leaks.find(item => item.id === id) ?? leaks[0];
          setLeakId(next.id);
          setCount(String(next.defaultCount));
        }} />
        <label htmlFor="leak-count">{leak.count}</label>
        <input id="leak-count" type="number" inputMode="numeric" min="1" max="50000" step="1" value={count}
          onChange={event => setCount(event.target.value)} aria-invalid={!validCount} aria-describedby={!validCount ? 'leak-count-help' : undefined} />
        {!validCount && <small id="leak-count-help">Enter a whole number from 1 to 50000.</small>}
        <label htmlFor="leak-rate">Share you could win back <strong>{share}%</strong></label>
        <input id="leak-rate" type="range" min="2" max="30" step="1" value={share} style={{ '--range-fill': ((share - 2) / 28) * 100 + '%' } as CSSProperties}
          aria-valuetext={share + ' percent'} onChange={event => setShare(Number(event.target.value))} />
        <div className="revenue-scale"><span>2%</span><span>15%</span><span>30%</span></div>
        <label htmlFor="job-value">Average job value ($)</label>
        <input id="job-value" type="number" inputMode="decimal" min="25" max="100000" step="any" value={value}
          onChange={event => setValue(event.target.value)} aria-invalid={!validPrice} aria-describedby={!validPrice ? 'job-value-help' : undefined} />
        {!validPrice && <small id="job-value-help">Enter a job value from $25 to $100000.</small>}
      </div>
      <div className="revenue-results">
        <dl aria-live="polite" aria-atomic="true">
          <div className="revenue-total"><dt><LuCalendarCheck2 size={22} aria-hidden="true" />{monthly ? 'Estimated revenue to win back' : 'Estimated revenue to win back each month'}</dt><dd>{valid ? dollars(revenue) : 'Pending'}</dd></div>
          <div><dt>Estimated jobs won back</dt><dd>{valid ? String(jobs) : 'Pending'}</dd></div>
          <div><dt>Value per lead</dt><dd>{valid ? dollars(revenue / leads, 2) : 'Pending'}</dd></div>
          <div><dt>{leak.period}</dt><dd>{valid ? spread : 'Pending'}</dd></div>
        </dl>
        <p>Jobs won back times your average job value. This is an estimate and not a promise. Your diagnostic shows the real numbers.</p>
        <a href="/book" className="button bubble-effect-btn sl-btn sl-btn-primary revenue-cta"><RollingLabel>Book My Lead Leak Diagnostic</RollingLabel></a>
      </div>
    </div>
  </section>;
}

type LeakId = (typeof leaks)[number]['id'];

/** Custom listbox ported from the Ads That Converts lead select. */
function LeakSelect({ value, onChange }: { value: LeakId; onChange: (id: LeakId) => void }) {
  const list = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const open = active >= 0;
  const selected = leaks.find(item => item.id === value) ?? leaks[0];
  const current = leaks.indexOf(selected);

  useEffect(() => {
    list.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  function choose(index: number) {
    onChange(leaks[index].id);
    setActive(-1);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const { key } = event;
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      const next = active + (key === 'ArrowDown' ? 1 : -1);
      setActive(open ? Math.max(0, Math.min(next, leaks.length - 1)) : current);
    } else if (open && (key === 'Home' || key === 'End')) {
      setActive(key === 'Home' ? 0 : leaks.length - 1);
    } else if (open && (key === 'Enter' || key === ' ')) {
      choose(active);
    } else if (open && key === 'Escape') {
      setActive(-1);
    } else return;
    event.preventDefault();
  }

  const Icon = selected.icon;
  return <div className="sl-select">
    <button type="button" id="leak-type" role="combobox" aria-expanded={open} aria-controls="leak-type-list" aria-labelledby="leak-type-label"
      aria-activedescendant={open ? 'leak-option-' + active : undefined}
      onClick={event => { event.currentTarget.focus({ preventScroll: true }); setActive(open ? -1 : current); }}
      onBlur={() => setActive(-1)} onKeyDown={onKeyDown}>
      <span className="sl-select-icon"><Icon aria-hidden="true" /></span>
      <span className="sl-select-text"><b>{selected.name}</b><small>{selected.note}</small></span>
      <LuChevronDown className="sl-select-chevron" size={18} aria-hidden="true" />
    </button>
    <div role="listbox" ref={list} id="leak-type-list" aria-labelledby="leak-type-label" hidden={!open}>
      {leaks.map((item, index) => {
        const OptionIcon = item.icon;
        return <div role="option" id={'leak-option-' + index} key={item.id} aria-selected={item.id === value} data-active={index === active}
          onMouseDown={event => event.preventDefault()} onMouseEnter={() => setActive(index)} onClick={() => choose(index)}>
          <span className="sl-select-icon"><OptionIcon aria-hidden="true" /></span>
          <span className="sl-select-text"><b>{item.name}</b><small>{item.note}</small></span>
          {item.id === value && <LuCheck className="sl-select-check" size={16} aria-hidden="true" />}
        </div>;
      })}
    </div>
  </div>;
}
