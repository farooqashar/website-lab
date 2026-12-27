import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { experience, profile, recentProjects, skillGroup } from '../data/profile';
import type { Goal } from '../lib/analytics';
import './v069.css';

interface Coupon {
  id: string;
  kind: string;
  headline: string;
  title: string;
  detail: string;
  offer?: { href: string; goal: Goal; label: string };
}

const variantId = 69;
const coupons: readonly Coupon[] = [
  {
    id: 'resume',
    kind: 'Résumé deal',
    headline: '100% FREE',
    title: 'The Ashar Farooq résumé',
    detail: 'One PDF, from MIT EECS to AI agents and infrastructure at SantAI.',
    offer: { href: profile.resumeUrl, goal: 'resume', label: 'Open PDF' },
  },
  ...recentProjects.slice(0, 3).map((project, index): Coupon => ({
    id: project.id,
    kind: 'Project special',
    headline: ['ASK IT', 'TEST IT', 'TRACE IT'][index],
    title: project.title,
    detail: project.description,
    offer: { href: project.href, goal: 'project', label: 'Visit project' },
  })),
  ...[skillGroup('AI'), skillGroup('Cloud'), skillGroup('Working style')].map(({ group, tags }, index): Coupon => ({
    id: group,
    kind: 'Skill bundle',
    headline: `${tags.length}-PACK`,
    title: group,
    detail: tags.join(index === 1 ? ' · ' : ', '),
  })),
];

export default function ExtremeCouponer() {
  const [clipped, setClipped] = useState<string[]>([]);
  const selected = coupons.filter((coupon) => clipped.includes(coupon.id));
  const { company, title } = experience[0];

  function toggle(id: string) {
    setClipped((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]);
  }

  return (
    <main className="coupon-flyer">
      <div className="coupon-sheet">
        <header className="coupon-cover">
          <div>
            <p className="coupon-stamp">Personal portfolio · Issue No. 069</p>
            <h1>Extreme<br /><em>Couponer</em></h1>
            <p className="coupon-deck">Clip a project, pocket a skill, grab a résumé.</p>
          </div>
          <div className="coupon-owner">
            <img src={profile.photos.avatar} alt={profile.name} />
            <div><p>Meet the couponer</p><strong>{profile.name}</strong><span>{title}, {company} · MIT EECS</span></div>
          </div>
        </header>

        <div className="coupon-layout">
          <section aria-labelledby="coupon-offers">
            <h2 id="coupon-offers">This week’s circular</h2>
            <a className="coupon-basket-shortcut" href="#v069-clippings">
              <span>Your clippings ({selected.length})</span><span aria-hidden="true">↓</span>
            </a>
            <ul className="coupon-grid">
              {coupons.map(({ id, title, headline, kind, detail, offer }) => {
                const active = clipped.includes(id);
                return (
                  <li key={id} className="coupon-ticket" data-clipped={active}>
                    <p className="coupon-kind">{kind} <span aria-hidden="true">✂</span></p>
                    <p className="coupon-price">{headline}</p>
                    <h3>{title}</h3>
                    <p className="coupon-detail">{detail}</p>
                    <div className="coupon-actions">
                      <button type="button" aria-label={`Clip ${title}`} aria-pressed={active} onClick={() => toggle(id)}>{active ? '✓ Clipped' : '✂ Clip'}</button>
                      {offer && <GoalLink variantId={variantId} goal={offer.goal} label={title} href={offer.href}>{offer.label} ↗</GoalLink>}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
          <aside className="coupon-basket" id="v069-clippings" aria-labelledby="coupon-basket-heading" tabIndex={-1}>
            <h2 id="coupon-basket-heading">Your clippings</h2>
            <p role="status">{selected.length} {selected.length === 1 ? 'coupon' : 'coupons'} clipped</p>
            {selected.length ? (
              <>
                <ul>
                  {selected.map(({ id, title, offer }) => (
                    <li key={id}>
                      {offer
                        ? <GoalLink variantId={variantId} goal={offer.goal} label={title} href={offer.href}>{title} ↗</GoalLink>
                        : <span>{title}</span>}
                      <button type="button" aria-label={`Remove ${title}`} onClick={() => toggle(id)}>×</button>
                    </li>
                  ))}
                </ul>
                <button className="coupon-clear" type="button" onClick={() => setClipped([])}>Clear clippings</button>
              </>
            ) : <p>Clip a deal to add it to this list.</p>}
          </aside>
        </div>

        <footer className="coupon-service">
          <div><p className="coupon-stamp">Customer service</p><h2>Have a deal for Ashar?</h2></div>
          <div className="coupon-contact">
            {profile.contactLinks.filter(({ label }) => label === 'Email' || label === 'Book a Meeting').map(({ label, href }) => (
              <GoalLink key={label} variantId={variantId} goal="contact" label={label} href={href}>{label} ↗</GoalLink>
            ))}
          </div>
        </footer>
      </div>
    </main>
  );
}
