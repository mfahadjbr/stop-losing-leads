import { useState } from 'react';
import { LuCheck, LuShieldCheck, LuTrendingUp, LuZap } from 'react-icons/lu';
import { ActionButton } from './ui/buttons';
import { RevealWords } from './ui/motion-text';

export const plans = [
  { name: 'Response Rescue', who: 'For owners who miss calls and reply too slowly.', features: ['Missed call text back in seconds.', 'Instant replies to web forms and texts.'], icon: LuZap, tag: 'Answer faster' },
  { name: 'Revenue Accelerator', who: 'For owners who reply once and then the lead goes quiet.', features: ['Everything in Response Rescue.', 'Follow up that keeps going until they book or say no.'], icon: LuTrendingUp, tag: 'Never go quiet' },
  { name: 'Revenue Protection Pro', who: 'For owners who want every leak closed and the numbers to prove it.', features: ['Speed follow up and a plan for your old contacts.', 'Reporting so you see what you are winning back.'], icon: LuShieldCheck, tag: 'Close every leak' },
];

const positions = ['is-left', 'is-center', 'is-right'];

export function Pricing() {
  const [active, setActive] = useState(1);
  const position = (i: number) => positions[(i - active + 1 + plans.length) % plans.length];

  return <section id="pricing" className="sl-section sl-pricing" aria-labelledby="pricing-title">
    <div className="sl-head">
      <span className="eyebrow">A plan for your leak</span>
      <h2 id="pricing-title"><RevealWords>Simple plans. <em>Pick the one that closes your leak.</em></RevealWords></h2>
      <p>Every business leaks in a different place. Here is how we fix each one. Not sure which fits? Book a diagnostic and we'll tell you honestly.</p>
      <div className="sl-range"><span className="sl-range-dot" aria-hidden="true" /><strong>$675 to $1160</strong><span>per month</span></div>
    </div>
    <div className="sl-plans">{plans.map((plan, i) => {
      const pos = position(i);
      return <article key={plan.name} className={'sl-plan-card ' + pos} aria-current={pos === 'is-center' || undefined}
        onClick={event => { if (pos !== 'is-center') { event.preventDefault(); setActive(i); } }}>
        <div className="sl-plan-head">
          <span className="sl-plan-icon"><plan.icon aria-hidden="true" /></span>
          <span className="sl-plan-tag">{plan.tag}</span>
        </div>
        <h3>{plan.name}</h3>
        <p className="sl-plan-who">{plan.who}</p>
        <ul>{plan.features.map(feature => <li key={feature}><span><LuCheck aria-hidden="true" /></span>{feature}</li>)}</ul>
        <ActionButton href="/book" className="sl-plan-button" icon={null}>Book a Call</ActionButton>
      </article>;
    })}</div>
    <div className="sl-plan-dots" role="group" aria-label="Choose a plan">
      {plans.map((plan, i) => <button key={plan.name} type="button" aria-label={'Show ' + plan.name} aria-pressed={i === active} onClick={() => setActive(i)} />)}
    </div>
    <p className="sl-note">You own your data and your system. We never pitch on the first call. We tell you if you don't need us.</p>
  </section>;
}
