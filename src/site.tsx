import { useState, type ReactNode } from 'react';
import { FaFacebookF, FaYoutube } from 'react-icons/fa6';
import { LuArchiveRestore, LuBot, LuCalendarClock, LuCalendarDays, LuCheck, LuClock3, LuHeartHandshake, LuMail, LuMapPin, LuMessageSquare, LuMessageSquareText, LuPhone, LuPhoneCall, LuPhoneMissed, LuBellRing, LuSend, LuUserRound, LuUsers, LuX, LuArrowUpRight, LuCircleHelp, LuTriangleAlert, LuHourglass, LuArchive, LuSparkles } from 'react-icons/lu';
import { Pricing } from './pricing';
import { ConversationImage } from './community';
import { TeamImage } from './team-image';
import { Proof } from './proof-section';
import { brief } from './brief-content';
import { Hero, Plan, FinalCTA } from './redesign';
import { Videos } from './video-gallery';
import { RevenueCalculator } from './revenue-calculator';
import { Navbar } from './ui/navbar';
import { ScrollReveal } from './ui/scroll-reveal';
import { ActionButton, BookButton } from './ui/buttons';
import { RevealLetters, RevealWords, RollingLabel } from './ui/motion-text';
export { Quiz } from './quiz-page';
export { Plan, FinalCTA } from './redesign';

export const CTA = () => <BookButton />;

const footerPages: [string, string][] = [['Home', '/'], ['Our Story', '/our-story'], ['Business Lab', '/business-lab'], ['Contact', '/contact'], ['Book a Call', '/book']];
const footerTools: [string, string][] = [['Leak Quiz', '/quiz'], ['Revenue Calculator', '/#revenue-calculator'], ['How It Works', '/#how-it-works'], ['Pricing', '/#pricing'], ['FAQ', '/#faq']];
function SkoolIcon() {
  return <span className="sl-skool-mark" aria-hidden="true">SK</span>;
}
const socials = [
  { label: 'YouTube', note: 'Watch the Lab', href: 'https://www.youtube.com/@stoplosingleadshq', icon: <FaYoutube aria-hidden="true" />, tone: 'is-youtube' },
  { label: 'Facebook', note: 'Follow along', href: 'https://www.facebook.com/profile.php?id=61575410375946', icon: <FaFacebookF aria-hidden="true" />, tone: 'is-facebook' },
  { label: 'Skool', note: 'Join the community', href: 'https://www.skool.com/thebusinesslab-5864/about', icon: <SkoolIcon />, tone: 'is-skool' },
];

export function Shell({ children }: { children: ReactNode }) {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Navbar />
    <main id="main">{children}</main>
    <footer className="sl-footer">
      <div className="sl-footer-glow" aria-hidden="true" />
      <div className="sl-footer-main">
        <div className="sl-footer-brand">
          <a href="/" aria-label="Stop Losing Leads HQ home"><img src="/assets/logo-nav.webp" alt="Stop Losing Leads HQ" width={640} height={292} loading="lazy" /></a>
          <p>Every lead answered. Every time. We build and run the follow up so you can get back to the work.</p>
          <div className="sl-footer-socials">{socials.map(item => <a key={item.label} className={item.tone} href={item.href} target="_blank" rel="noreferrer" aria-label={item.label + ' ' + item.note} title={item.label}>{item.icon}</a>)}</div>
        </div>
        <nav className="sl-footer-col" aria-label="Footer pages"><h3>Pages</h3>{footerPages.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
        <nav className="sl-footer-col" aria-label="Footer tools"><h3>Tools</h3>{footerTools.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
        <div className="sl-footer-col sl-footer-contact"><h3>Talk to us</h3>
          <a href="tel:+19402027945"><LuPhone aria-hidden="true" />(940) 202 7945</a>
          <a href="mailto:hello@mail.stoplosingleadshq.com"><LuMail aria-hidden="true" />Email our team</a>
          <span><LuMapPin aria-hidden="true" />Carrollton TX</span>
          <span><LuClock3 aria-hidden="true" />Mon to Fri 9am to 5pm</span>
        </div>
      </div>
      <div className="sl-footer-word" aria-hidden="true">Stop Losing Leads</div>
      <div className="sl-footer-bottom">
        <span>© 2026 Stop Losing Leads HQ. All rights reserved.</span>
        <span className="sl-footer-made"><i aria-hidden="true" />Built in Texas for service business owners</span>
      </div>
    </footer>
    <ScrollReveal />
  </>;
}

const problems = [
  { icon: LuPhoneMissed, title: 'The phone rings and nobody picks up.', body: 'That caller just Googled your competitor. They picked up on the first ring.' },
  { icon: LuHourglass, title: 'The web form sits overnight.', body: 'That prospect contacted three businesses. You replied last.' },
  { icon: LuMessageSquareText, title: 'One reply then silence.', body: 'Nobody follows up again. A good lead goes cold.' },
  { icon: LuArchive, title: 'Old contacts collect dust.', body: 'You already paid to reach these people. Give them a reason to come back.' },
];
const stewardship = [
  { icon: LuPhoneCall, title: 'Answer in seconds', body: 'Every call text and form gets a reply while the lead is still looking.' },
  { icon: LuBellRing, title: 'Follow up until they decide', body: 'Nobody goes cold because you were busy on a job.' },
  { icon: LuArchiveRestore, title: 'Wake up old contacts', body: 'The list you already paid for turns back into booked work.' },
];
const changes = [
  { label: 'Missed calls', icon: LuPhone, before: 'A missed call goes to voicemail then to your competitor.', after: 'A missed call gets a text back in seconds.' },
  { label: 'Web inquiries', icon: LuMessageSquare, before: 'A web form waits until tonight.', after: 'A web form gets an answer before they close the tab.' },
  { label: 'Follow up', icon: LuClock3, before: 'One reply then silence.', after: 'Follow up keeps going until they book or say no.' },
  { label: 'Past contacts', icon: LuUsers, before: 'Old contacts sit in a spreadsheet.', after: 'Old contacts get a reason to come back.' },
  { label: 'Your time', icon: LuCalendarDays, before: 'You answer the phone between jobs.', after: 'You do the job and the system answers.' },
];

function Comparison() {
  return <section className="sl-section sl-compare">
    <div className="sl-head"><span className="eyebrow">Same leads. A different way to work.</span><h2><RevealWords>More follow through. <em>Less falling through.</em></RevealWords></h2></div>
    <div className="sl-table">
      <table>
        <thead><tr><th scope="col">Where it changes</th><th scope="col">Without a system</th><th scope="col" className="is-ours"><span><i aria-hidden="true" />With your system</span></th></tr></thead>
        <tbody>{changes.map(item => <tr key={item.label}>
          <th scope="row"><span className="sl-table-label"><span className="sl-table-icon"><item.icon aria-hidden="true" /></span>{item.label}</span></th>
          <td><span className="sl-table-cell"><LuX aria-hidden="true" />{item.before}</span></td>
          <td className="is-ours"><span className="sl-table-cell"><LuCheck aria-hidden="true" />{item.after}</span></td>
        </tr>)}</tbody>
      </table>
    </div>
  </section>;
}

export function Guide() {
  return <section className="sl-section sl-guide">
    <div className="sl-guide-card">
      <div className="sl-guide-photo"><TeamImage className="guide-team-image" /></div>
      <div className="sl-guide-copy">
        <span className="eyebrow">Your business deserves a guide</span>
        <h2><RevealWords>{brief.guide.headline}</RevealWords></h2>
        <p>We're Kevin Marcie and Jordanna. We run our own businesses and lost leads the same way you do. So we built the system we needed.</p>
        <p>We don't sell you more leads. We help you steward the ones you already paid for.</p>
        <ul className="sl-guide-points">
          <li><LuHeartHandshake aria-hidden="true" />Owners helping owners</li>
          <li><LuCalendarClock aria-hidden="true" />Seventeen years in business</li>
        </ul>
      </div>
      <div className="sl-guide-action"><ActionButton className="meet-team-button" href="/our-story#team" icon={null} lead={<LuUsers aria-hidden="true" />}>Meet the team</ActionButton></div>
    </div>
  </section>;
}

const faqs = [
  ['Do I need more leads first?', 'No. If you get prospects but struggle to respond quickly or follow up consistently this matters now. The system works with the contacts you already have.'],
  ['Do you replace my marketing?', 'No. We do not run ads or SEO. We focus on what happens after a prospect comes in. Your marketing brings people in. We make sure they convert.'],
  ['Do I need to be tech savvy?', 'No. We handle everything. You approve the plan we build and install. Most clients go live without touching a single setting.'],
  ['What if I already have a CRM?', 'That is exactly who we help. A CRM without automations is an expensive contact list. We turn it into an automated follow up and nurture machine.'],
  ['What does it cost?', brief.pricingAnswer],
];

export function Faq() {
  return <section id="faq" className="sl-section sl-faq" aria-labelledby="faq-title">
    <div className="sl-head">
      <span className="eyebrow"><LuCircleHelp aria-hidden="true" />Answers before we start</span>
      <h2 id="faq-title"><RevealWords>Frequently asked <em>questions.</em></RevealWords></h2>
      <p>What owners ask before their first call.</p>
    </div>
    <div className="sl-faq-list">{faqs.map(([q, a], i) => <details className="sl-faq-item" key={q} open={i === 0}><summary><RollingLabel>{q}</RollingLabel></summary><p>{a}</p></details>)}</div>
  </section>;
}

export function Home() {
  return <>
    <Hero />
    <section className="sl-section sl-problem" id="problem">
      <div className="sl-head"><span className="eyebrow"><LuTriangleAlert aria-hidden="true" />The leak isn't always obvious</span><h2><RevealWords>You're not short on leads. <em>You're losing the ones you have.</em></RevealWords></h2></div>
      <div className="sl-card-grid sl-grid-4">{problems.map(p => <article className="sl-card" key={p.title}><span className="sl-icon"><p.icon aria-hidden="true" /></span><h3>{p.title}</h3><p>{p.body}</p></article>)}</div>
      <p className="sl-callout">{brief.problemClosing}</p>
    </section>
    <Guide />
    <Plan />
    <Pricing />
    <Comparison />
    <RevenueCalculator />
    <Proof />
    <Videos />
    <section className="sl-section sl-stakes">
      <span className="eyebrow">Steward what you already have</span>
      <h2><RevealWords>{brief.stakes.headline}</RevealWords></h2>
      <p>{brief.stakes.body}</p>
      <div className="sl-stakes-grid">{stewardship.map((item, i) => <article className="sl-card sl-stake-card" key={item.title}>
        <span className="sl-stake-num" aria-hidden="true">0{i + 1}</span>
        <span className="sl-icon"><item.icon aria-hidden="true" /></span>
        <h3>{item.title}</h3><p>{item.body}</p>
      </article>)}</div>
      <div className="sl-center"><ActionButton href="/book" icon={null} lead={<LuCalendarDays aria-hidden="true" />}>Book a Call</ActionButton></div>
    </section>
    <Faq />
    <FinalCTA />
  </>;
}

const founders = [
  { name: 'Kevin', role: 'Co founder', focus: 'Systems architect', body: 'Designs every follow up system and runs his own businesses on them.' },
  { name: 'Marcie', role: 'Co founder', focus: 'Coaching and client success', body: 'Walked away from thirty years in corporate to help owners steward what they already have.' },
  { name: 'Jordanna', role: 'Co founder', focus: 'Strategy and client relationships', body: 'Makes sure every system fits the business it is built for and signs off before anything goes live.' },
];
const agents = [
  { name: 'Mav', role: 'AI agent', focus: 'Strategy agent with Jordanna', body: 'Finds the leak. Shapes the message. Names the next move.' },
  { name: 'River', role: 'AI agent', focus: 'Execution agent with Kevin and Marcie', body: 'Ships the work. Content scheduling reporting and the numbers.' },
];

export function PageHero({ eyebrow, title, children, className = '' }: { eyebrow: string; title: ReactNode; children?: ReactNode; className?: string }) {
  return <section className={'sl-hero sl-page-hero ' + className}>
    <div className="sl-hero-inner">
      <span className="sl-badge">{eyebrow}</span>
      <h1><RevealLetters>{title}</RevealLetters></h1>
      {children}
    </div>
  </section>;
}

export function Story() {
  return <>
    <PageHero eyebrow="Our story in Carrollton Texas" title={<>We built this <span className="accent">for ourselves first.</span></>}>
      <p className="sl-hero-lede">Seventeen years as owners. One follow up system we needed for ourselves.</p>
    </PageHero>
    <section className="sl-section sl-story">
      <div className="sl-story-photo"><TeamImage className="story-team-image" /></div>
      <article className="sl-story-copy">{brief.story.map(p => <p key={p}>{p}</p>)}<CTA /></article>
    </section>
    <section className="sl-section sl-team" id="team">
      <div className="sl-head"><span className="eyebrow"><LuUsers aria-hidden="true" />The people and the systems</span><h2><RevealWords>Meet the <em>team.</em></RevealWords></h2><p>Three founders and two AI agents. Every system runs on our own business first.</p></div>
      <div className="sl-team-grid">{founders.map(person => <article className="sl-team-card" key={person.name}>
        <div className="sl-team-top"><span className="sl-avatar">{person.name[0]}</span><span className="sl-role"><LuUserRound aria-hidden="true" />{person.role}</span></div>
        <h3>{person.name}</h3><small>{person.focus}</small><p>{person.body}</p>
      </article>)}</div>
      <div className="sl-team-grid sl-agents">{agents.map(agent => <article className="sl-team-card is-agent" key={agent.name}>
        <div className="sl-team-top"><span className="sl-avatar"><LuBot aria-hidden="true" /></span><span className="sl-role"><LuSparkles aria-hidden="true" />{agent.role}</span></div>
        <h3>{agent.name}</h3><small>{agent.focus}</small><p>{agent.body}</p>
      </article>)}</div>
      <p className="sl-note"><LuHeartHandshake aria-hidden="true" />And the team behind us who make it all possible.</p>
    </section>
    <Videos />
    <FinalCTA />
  </>;
}

const reach = [
  { icon: LuPhone, title: 'Call our team', body: '(940) 202 7945', href: 'tel:+19402027945' },
  { icon: LuMail, title: 'Email us', body: 'hello@mail.stoplosingleadshq.com', href: 'mailto:hello@mail.stoplosingleadshq.com' },
  { icon: LuMapPin, title: 'Location', body: 'Carrollton TX', href: undefined },
  { icon: LuCalendarClock, title: 'Hours', body: 'Mon to Fri 9am to 5pm Central', href: undefined },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  return <>
    <PageHero className="sl-contact-hero" eyebrow="Let's find your leak" title={<>Talk to <span className="accent">our team.</span></>}>
      <p className="sl-hero-lede">{brief.contact.body}</p>
      <div className="sl-form-shell">
        {sent ? <div className="sl-thanks" role="status">
          <span className="sl-icon sl-icon-lg"><LuCheck aria-hidden="true" /></span>
          <h2>Thank you.</h2>
          <p>Your email app has your message ready. Send it and we reply within one business day.</p>
          <button type="button" className="button bubble-effect-btn sl-btn sl-btn-secondary" onClick={() => setSent(false)}><RollingLabel>Write another message</RollingLabel></button>
        </div> : <form id="diagnostic-form" className="sl-contact-form" onSubmit={event => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const body = Array.from(data.entries()).map(([k, v]) => k + ': ' + v).join('\n');
          window.location.href = 'mailto:hello@mail.stoplosingleadshq.com?subject=' + encodeURIComponent('Lead Leak Diagnostic request') + '&body=' + encodeURIComponent(body);
          setSent(true);
        }}>
          <div className="sl-form-title"><span className="sl-icon"><LuSend aria-hidden="true" /></span><div><h2>A little about your business.</h2><p>We reply within one business day.</p></div></div>
          <div className="form-grid">
            <label>Full Name<input name="Full Name" type="text" autoComplete="name" placeholder="Your full name" /></label>
            <label>Phone Number *<input name="Phone Number" type="tel" autoComplete="tel" placeholder="Your phone number" required /></label>
            <label>Email Address *<input name="Email Address" type="email" autoComplete="email" placeholder="you@business.com" required /></label>
            <label>Business Name<input name="Business Name" type="text" autoComplete="organization" placeholder="Your business name" /></label>
          </div>
          <label>Message<textarea name="Message" rows={5} placeholder="Tell us a little about your business and how we can help." /></label>
          <button type="submit" className="button bubble-effect-btn sl-btn sl-btn-primary sl-form-submit"><RollingLabel>Send My Message</RollingLabel><span className="button-arrow"><LuArrowUpRight aria-hidden="true" /></span></button>
        </form>}
      </div>
    </PageHero>
    <section className="sl-section sl-reach">
      <div className="sl-reach-grid">{reach.map(({ icon: Icon, title, body, href }) => {
        const inner = <><span className="sl-icon"><Icon aria-hidden="true" /></span><strong>{title}</strong><small>{body}</small></>;
        return href ? <a key={title} className="sl-detail" href={href}>{inner}</a> : <div key={title} className="sl-detail">{inner}</div>;
      })}</div>
    </section>
    <section className="sl-section sl-next">
      <div className="sl-next-photo"><ConversationImage /></div>
      <div className="sl-next-copy">
        <span className="eyebrow">What happens next</span>
        <h2><RevealWords>Simple from <em>the first hello.</em></RevealWords></h2>
        <ol>{brief.contact.steps.map((step, i) => <li key={step}><span className="sl-step-dot">{i + 1}</span><p>{step}</p></li>)}</ol>
        <p className="sl-fast"><i />We respond fast. Obviously.</p>
      </div>
    </section>
  </>;
}
