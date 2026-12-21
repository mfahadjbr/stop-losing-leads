import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { LuArrowLeft, LuArrowRight, LuCalendarCheck2, LuCalendarClock, LuCalendarDays, LuChevronLeft, LuChevronRight, LuClock3, LuHouse } from 'react-icons/lu';
import { TimeZonePicker } from './time-zone-picker';
import { businessHourSlots } from './slots';
import './booking.css';

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const steps = ['Date and time', 'Your details', 'Review'];
const subscribe = () => () => {};

function ymd(date: Date) {
  return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
}

function timeLabel(iso: string, zone: string) {
  return new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: zone });
}

function dateLabel(date: Date) {
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).replaceAll(',', '');
}

/** Three step diagnostic booking, ported from the Ads That Converts consultation calendar. */
export function CalendarPicker() {
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const localZone = ready ? Intl.DateTimeFormat().resolvedOptions().timeZone : 'America/Chicago';
  const [chosenZone, setChosenZone] = useState('');
  const zone = chosenZone || localZone;
  const zones = ready && typeof Intl.supportedValuesOf === 'function'
    ? Array.from(new Set([localZone, ...Intl.supportedValuesOf('timeZone')])) : [localZone];
  const currentDate = ready
    ? new Intl.DateTimeFormat('sv-SE', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
    : new Date().toISOString().slice(0, 10);
  const today = new Date(currentDate + 'T00:00:00');
  const [monthOffset, setMonthOffset] = useState(0);
  const month = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  const [day, setDay] = useState<Date | null>(null);
  const [time, setTime] = useState('');
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [business, setBusiness] = useState('');
  const [notes, setNotes] = useState('');
  const [available, setAvailable] = useState<Record<string, string[]>>({});
  const [done, setDone] = useState(false);
  const shell = useRef<HTMLDivElement>(null);
  const firstStep = useRef(true);

  // Steps change the card height, so bring its top back into view when it scrolls away.
  useEffect(() => {
    if (firstStep.current) { firstStep.current = false; return; }
    const box = shell.current?.getBoundingClientRect();
    if (box && box.top < 90) window.scrollBy({ top: box.top - 110, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [step, done]);

  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const monthKey = ready ? ymd(month) : '';

  // Static calendar: our posted business hours, shown in the visitor's time zone.
  useEffect(() => {
    if (!monthKey) return;
    const first = new Date(monthKey + 'T00:00:00');
    const last = new Date(first.getFullYear(), first.getMonth() + 1, 0);
    setAvailable(businessHourSlots(ymd(first), ymd(last), zone));
  }, [monthKey, zone]);

  const daySlots = day ? available[ymd(day)] ?? [] : [];

  function moveMonth(by: number) {
    setMonthOffset(offset => Math.max(0, offset + by));
    setDay(null);
    setTime('');
  }

  const appointment = (day ?? today).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }).replaceAll(',', '');

  return <div className="consult-shell" ref={shell}><div className="consult-picker">
    <header className="consult-overview">
      <span className="consult-wordmark">Stop Losing Leads <b>HQ</b></span>
      <h2>Book Your <span>Diagnostic</span></h2>
      <p className="consult-description">Meet with our team to find where leads slip away in your business and what it takes to close the leak.</p>
      <div className="consult-meta">
        <strong><LuClock3 size={16} aria-hidden="true" />30 min</strong>
        <strong className="consult-appointment" aria-live="polite">
          <LuCalendarDays size={16} aria-hidden="true" />
          <span className="consult-appointment-text">
            <span>{appointment}</span>
            {time && <span>{timeLabel(time, zone)}</span>}
          </span>
        </strong>
      </div>
      <p className="consult-quote"><q>Every good plan starts with a conversation.</q></p>
    </header>
    <div className="consult-body">
      {done ? <section className="consult-done" role="status">
        <span className="consult-done-icon"><LuCalendarCheck2 size={30} aria-hidden="true" /></span>
        <h3>Thank you{name ? ' ' + name.split(' ')[0] : ''}.</h3>
        <p>Your Lead Leak Diagnostic is booked. We look forward to talking with you.</p>
        {day && <p className="consult-done-time"><LuCalendarClock size={18} aria-hidden="true" />{dateLabel(day)} at {timeLabel(time, zone)}</p>}
        <a className="consult-primary consult-home" href="/"><LuHouse size={17} aria-hidden="true" /><span>Back to home</span></a>
      </section> : <>
      <ol className="consult-progress" aria-label="Booking progress">
        {steps.map((label, index) => <li key={label} aria-current={step === index + 1 ? 'step' : undefined}
          className={index + 1 <= step ? 'is-reached' : undefined}>{index + 1}. {label}</li>)}
      </ol>
      {step === 3 && day ? <section className="consult-review">
        <button type="button" className="consult-back" onClick={() => setStep(2)}><LuArrowLeft size={17} aria-hidden="true" />Edit details</button>
        <h3>Review your request</h3>
        <dl>
          <dt>Preferred appointment</dt><dd>{dateLabel(day)}<br />{timeLabel(time, zone)} {zone.replaceAll('_', ' ')}</dd>
          <dt>Name</dt><dd>{name}</dd>
          <dt>Email</dt><dd>{email}</dd>
          <dt>Phone</dt><dd>{phone}</dd>
          {business && <><dt>Business</dt><dd>{business}</dd></>}
          {notes && <><dt>What you want to cover</dt><dd>{notes}</dd></>}
        </dl>
        <button type="button" className="consult-primary consult-next consult-confirm" onClick={() => setDone(true)}>
          <span>Confirm booking</span> <LuArrowRight size={18} aria-hidden="true" />
        </button>
      </section> : step === 2 ? <form onSubmit={event => { event.preventDefault(); setStep(3); }}>
        <button type="button" className="consult-back" onClick={() => setStep(1)}><LuArrowLeft size={17} aria-hidden="true" />Change date or time</button>
        <h3>Your details</h3>
        <div className="consult-fields">
          <label>Name<input required value={name} onChange={event => setName(event.target.value)} name="name" autoComplete="name" placeholder="Your full name" /></label>
          <label>Email<input required type="email" value={email} onChange={event => setEmail(event.target.value)} name="email" autoComplete="email" placeholder="you@business.com" /></label>
          <label>Phone<input required type="tel" value={phone} onChange={event => setPhone(event.target.value)} name="phone" autoComplete="tel" placeholder="(940) 555 0123" /></label>
          <label>Business name<input value={business} onChange={event => setBusiness(event.target.value)} name="business" autoComplete="organization" placeholder="Your business name" /></label>
        </div>
        <label>What would you like to cover? Optional<textarea value={notes} onChange={event => setNotes(event.target.value)} name="notes" rows={3} placeholder="How leads reach you today and what feels slow." /></label>
        <button className="consult-primary consult-next consult-review-button" type="submit"><span>Review request</span> <LuArrowRight size={18} aria-hidden="true" /></button>
      </form> : <>
        <h3>Select a date and time</h3>
        <div className="consult-slot-layout"><div>
          <div className="consult-month">
            <button type="button" aria-label="Previous month" disabled={monthOffset === 0} onClick={() => moveMonth(-1)}><LuChevronLeft size={22} /></button>
            <strong aria-live="polite">{month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</strong>
            <button type="button" aria-label="Next month" disabled={monthOffset >= 3} onClick={() => moveMonth(1)}><LuChevronRight size={22} /></button>
          </div>
          <div className="consult-days">
            {weekdays.map(w => <small key={w}>{w}</small>)}
            {Array.from({ length: month.getDay() }, (_, i) => <span key={'blank' + i} />)}
            {Array.from({ length: days }, (_, i) => {
              const date = new Date(month.getFullYear(), month.getMonth(), i + 1);
              return <button type="button" key={i} disabled={date <= today || !available[ymd(date)]?.length}
                aria-label={dateLabel(date)} aria-pressed={date.getTime() === day?.getTime()}
                onClick={() => { setDay(date); setTime(''); }}>{i + 1}</button>;
            })}
          </div>
        </div>
        <div className="consult-slot-panel">
          <TimeZonePicker zone={zone} zones={zones} onChange={value => { setChosenZone(value); setDay(null); setTime(''); }} />
          <fieldset className="consult-times" disabled={!day}>
            <legend>Pick a time</legend>
            {!day && <div className="consult-slot-empty">
              <span><LuCalendarClock size={24} aria-hidden="true" /></span>
              <p>Select a date to see available times.</p>
            </div>}
            {day && <div className="consult-slot-list">{daySlots.map(slot =>
              <label key={slot}><input type="radio" name="consultation-time" checked={time === slot} onChange={() => setTime(slot)} />{timeLabel(slot, zone)}</label>
            )}</div>}
          </fieldset>
        </div></div>
        <button type="button" disabled={!time} className="consult-primary consult-next" onClick={() => setStep(2)}><span>Continue to details</span> <LuArrowRight size={18} aria-hidden="true" /></button>
      </>}
      </>}
    </div>
  </div></div>;
}
