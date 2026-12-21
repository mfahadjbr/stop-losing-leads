import { FinalCTA } from './redesign';
import { LuCompass, LuMessagesSquare, LuUsers, LuSprout } from 'react-icons/lu';
import { ActionButton, BookButton } from './ui/buttons';
import { RevealLetters, RevealWords } from './ui/motion-text';
import { Videos } from './video-gallery';

const skool = 'https://www.skool.com/thebusinesslab-5864/about';

export function ConversationImage() {
  return <figure className="conversation-image"><img src="/assets/team-conversation-edited-v1.png" alt="Edited meeting portrait of the three owners from the supplied reference" loading="lazy" width={1536} height={1024} /></figure>;
}

const points = [
  { icon: LuUsers, title: 'A room for owners', body: 'Work on your systems alongside other business owners.' },
  { icon: LuCompass, title: 'Steward what you have', body: 'Start with the leads and contacts you already paid for.' },
  { icon: LuMessagesSquare, title: 'Real conversations', body: 'See the conversations inside our Business Lab sessions.' },
];

export function BusinessLab() {
  return <>
    <section className="sl-hero sl-lab-hero">
      <div className="sl-lab-grid">
        <div className="sl-lab-copy">
          <span className="sl-badge">The Business Lab</span>
          <h1><RevealLetters>Build your business <span className="accent">with other owners.</span></RevealLetters></h1>
          <p className="sl-hero-lede">The Business Lab is the community every client joins and the room for owners who are not ready for done for you.</p>
          <div className="sl-hero-actions">
            <ActionButton href={skool} target="_blank">Join on Skool</ActionButton>
            <ActionButton href="/book" variant="secondary" icon={null}>Book a Call</ActionButton>
          </div>
        </div>
        <figure className="sl-lab-image lab-brand-image"><img src="/assets/From Chaos to Clarity_ Business Lab.png" alt="The Business Lab owners at a strategy workspace" width={1149} height={1371} /></figure>
      </div>
    </section>
    <section className="sl-section sl-lab-points">
      <div className="sl-head"><span className="eyebrow">A place to work on your business</span><h2><RevealWords>You do not need another course. <em>You need the follow up handled.</em></RevealWords></h2></div>
      <div className="sl-card-grid sl-grid-3">{points.map(({ icon: Icon, title, body }) => <article className="sl-card" key={title}><span className="sl-icon"><Icon aria-hidden="true" /></span><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>
    <Videos />
    <section className="sl-section sl-lab-close">
      <div className="sl-close-card">
        <span className="eyebrow">Start with what you have</span>
        <h2><RevealWords>Before you buy more leads <em>steward the ones you have.</em></RevealWords></h2>
        <div className="sl-hero-actions">
          <BookButton />
          <ActionButton href={skool} variant="secondary" target="_blank">The Lab on Skool</ActionButton>
        </div>
      </div>
    </section>
    <FinalCTA />
  </>;
}
