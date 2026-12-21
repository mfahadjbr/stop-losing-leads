import { useEffect, useId, useRef, useState } from 'react';
import { LuCheck, LuChevronDown, LuGlobe } from 'react-icons/lu';

export function TimeZonePicker({ zone, zones, onChange }: { zone: string; zones: string[]; onChange: (value: string) => void }) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const format = (value: string) => value.replaceAll('_', ' ');
  const matches = zones.filter(value => format(value).toLowerCase().includes(format(query.trim()).toLowerCase()));

  useEffect(() => {
    const options = list.current;
    const option = options?.children[active];
    if (!open || !options || !option) return;
    const row = option.getBoundingClientRect();
    const visible = options.getBoundingClientRect();
    if (row.top < visible.top) options.scrollTop += row.top - visible.top;
    else if (row.bottom > visible.bottom) options.scrollTop += row.bottom - visible.bottom;
  }, [active, open]);

  useEffect(() => {
    if (open) menu.current?.scrollIntoView({ block: 'nearest' });
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  function choose(value: string) {
    if (value !== zone) onChange(value);
    close();
  }

  return <div className="consult-zone" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }} onKeyDown={event => {
    if (open && event.key === 'Escape') { event.preventDefault(); close(); }
  }}>
    <span id={id + '-label'}>Time zone</span>
    <button type="button" ref={trigger} className="consult-zone-trigger" aria-expanded={open}
      aria-controls={open ? id + '-panel' : undefined} aria-labelledby={id + '-label ' + id + '-value'}
      onClick={() => { setQuery(''); setActive(Math.max(0, zones.indexOf(zone))); setOpen(!open); }}>
      <LuGlobe size={17} aria-hidden="true" /><span id={id + '-value'}>{format(zone)}</span><LuChevronDown size={16} aria-hidden="true" />
    </button>
    {open && <div ref={menu} id={id + '-panel'} className="consult-zone-menu">
      <input autoFocus type="text" role="combobox" aria-label="Search time zones" placeholder="Search city or region"
        autoComplete="off" aria-expanded="true" aria-autocomplete="list" aria-controls={id + '-list'}
        aria-activedescendant={matches[active] ? id + '-option-' + active : undefined} value={query}
        onChange={e => { setQuery(e.target.value); setActive(0); }}
        onKeyDown={e => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            setActive(i => Math.max(0, Math.min(matches.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1))));
          } else if (e.key === 'Enter' && matches[active]) {
            e.preventDefault();
            choose(matches[active]);
          }
        }} />
      <div ref={list} id={id + '-list'} role="listbox" aria-label="Time zones" className="consult-zone-options">
        {matches.map((value, i) => <div key={value} id={id + '-option-' + i} role="option"
          aria-selected={value === zone} data-active={i === active} onMouseDown={e => e.preventDefault()}
          onClick={() => choose(value)}>{format(value)}{value === zone && <LuCheck size={15} aria-hidden="true" />}</div>)}
      </div>
      {!matches.length && <small role="status">No matching time zones.</small>}
    </div>}
  </div>;
}
