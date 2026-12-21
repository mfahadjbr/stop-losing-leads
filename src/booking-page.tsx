import { LuCalendarDays, LuClock3, LuMail, LuMapPin, LuPhone, LuShieldCheck, LuMessageCircle, LuWrench, LuCompass } from 'react-icons/lu';
import { CalendarPicker } from './booking/calendar-picker';
import { RevealLetters, RevealWords } from './ui/motion-text';
import { Faq } from './site';

const details = [
  { icon: LuMapPin, title: 'Location', body: 'Carrollton TX', href: undefined },
  { icon: LuPhone, title: 'Phone', body: '(940) 202 7945', href: 'tel:+19402027945' },
  { icon: LuMail, title: 'Email', body: 'hello@mail.stoplosingleadshq.com', href: 'mailto:hello@mail.stoplosingleadshq.com' },
  { icon: LuClock3, title: 'Business Hours', body: 'Mon to Fri 9am to 5pm Central', href: undefined },
];

const expectations = [
  { icon: LuMessageCircle, title: 'No pitch', body: 'We never pitch on the first call.' },
  { icon: LuShieldCheck, title: 'Yours to keep', body: 'You own your data and your system.' },
  { icon: LuWrench, title: 'No tech skills', body: 'We set up everything. You approve it.' },
  { icon: LuCompass, title: 'Straight answers', body: "We tell you if you don't need us." },
];

export function Booking() {
  return <>
    <section className="sl-hero book-hero" aria-labelledby="book-title">
      <div className="book-stack">
        <div className="book-intro">
          <span className="sl-badge">Book a call</span>
          <h1 id="book-title"><RevealLetters>Book Your Lead Leak <span className="accent">Diagnostic.</span></RevealLetters></h1>
          <p className="sl-hero-lede">Thirty minutes with our team. We look at how leads reach you today and show you where they slip away.</p>
        </div>
        <div className="book-calendar"><CalendarPicker /></div>
        <div className="book-details">
          {details.map(({ icon: Icon, title, body, href }) => {
            const inner = <><span><Icon size={18} aria-hidden="true" /></span><strong>{title}</strong><small>{body}</small></>;
            return href ? <a key={title} className="contact-detail-card" href={href}>{inner}</a> : <div key={title} className="contact-detail-card">{inner}</div>;
          })}
        </div>
      </div>
    </section>
    <section className="sl-section book-expect" aria-labelledby="expect-title">
      <div className="sl-head">
        <span className="eyebrow">What to expect</span>
        <h2 id="expect-title"><RevealWords>Thirty minutes. <em>Zero pressure.</em></RevealWords></h2>
      </div>
      <div className="expect-grid">
        {expectations.map(({ icon: Icon, title, body }) => <article className="expect-card" key={title}>
          <span className="card-icon"><Icon aria-hidden="true" /></span>
          <h3>{title}</h3>
          <p>{body}</p>
        </article>)}
      </div>
    </section>
    <Faq />
  </>;
}
