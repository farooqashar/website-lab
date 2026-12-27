import { useRef, useState, type KeyboardEvent } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, lifeHappenings, profile, projectById, recentProjects } from '../data/profile';
import { cartridgeMenu, moveCursor, type CartridgePage } from './v024-cartridge';
import './v024.css';

function CartridgePageView({ page }: { page: CartridgePage }) {
  switch (page) {
    case 'Profile': return <><p><b>{profile.name}</b> · {profile.headline}</p><p>{profile.about}</p></>;
    case 'Projects': return (
      <ul>{recentProjects.slice(0, 4).map(({ id, title, href }) => <li key={id}><GoalLink variantId={24} goal="project" label={title} href={href}>{title} ↗</GoalLink></li>)}</ul>
    );
    case 'Work': return (
      <ul>
        {experience.slice(0, 2).map(({ title, company, dates }) => <li key={company}><b>{company}</b><br />{title} · {dates}</li>)}
        <li>{education[0].degree}</li>
      </ul>
    );
    case 'Travel': return (
      <><p><b>{profile.facts.countriesTraveled} countries visited</b></p><p>{profile.facts.usStatesAndTerritoriesVisited} U.S. states and territories</p><p>{lifeHappenings.map(({ chapter }) => chapter).join(' → ')}</p></>
    );
    case 'Contact / Résumé': return (
      <ul>
        <li><GoalLink variantId={24} goal="resume" label="Résumé" href={profile.resumeUrl}>Open résumé ↗</GoalLink></li>
        {profile.contactLinks.slice(0, 3).map(({ label, href }) => <li key={label}><GoalLink variantId={24} goal="contact" label={label} href={href}>{label} ↗</GoalLink></li>)}
      </ul>
    );
  }
}

export default function PocketCartridge() {
  const [cursor, setCursor] = useState(0);
  const [page, setPage] = useState<CartridgePage | null>(null);
  const screenTitle = useRef<HTMLHeadingElement>(null);
  const menuButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const pageContent = useRef<HTMLDivElement>(null);
  const email = profile.contactLinks[0];
  const project = projectById('lirr-live');

  function move(direction: -1 | 1, fromKeyboard = false) {
    const next = moveCursor(cursor, direction);
    setCursor(next);
    if (page) {
      if (pageContent.current?.contains(document.activeElement)) focusScreen();
      setPage(cartridgeMenu[next]);
    } else if (fromKeyboard) {
      menuButtons.current[next]?.focus();
    }
  }

  function controlKeys(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    switch (event.key) {
      case 'ArrowUp':
      case 'ArrowLeft': event.preventDefault(); move(-1, true); break;
      case 'ArrowDown':
      case 'ArrowRight': event.preventDefault(); move(1, true); break;
      case 'a':
      case 'A': setPage(cartridgeMenu[cursor]); focusScreen(); break;
      case 'b':
      case 'B':
      case 'Escape': setPage(null); focusScreen(); break;
    }
  }

  function focusScreen() {
    screenTitle.current?.focus({ preventScroll: true });
  }

  return (
    <main className="v024">
      <div className="dmg-shell" onKeyDown={controlKeys}>
        <div className="dmg-seam" aria-hidden="true" />
        <div className="dmg-bezel">
          <p className="dmg-bezel-label"><span />DOT MATRIX WITH STEREO SOUND</p>
          <div className="dmg-power"><i aria-hidden="true" /><span>POWER</span></div>
          <section className="dmg-lcd" aria-labelledby="v024-lcd-title">
            <p className="dmg-lcd-brand">AF CARTRIDGE / 024</p>
            <h1 id="v024-lcd-title" aria-live="polite" ref={screenTitle} tabIndex={-1}>{page ?? 'Pocket Portfolio'}</h1>
            {page ? <div className="dmg-page" ref={pageContent}><CartridgePageView page={page} /></div> : (
              <ul className="dmg-menu">{cartridgeMenu.map((label, index) => (
                <li key={label}>
                  <button
                    type="button"
                    ref={(button) => { menuButtons.current[index] = button; }}
                    data-cursor={cursor === index}
                    onFocus={() => setCursor(index)}
                    onClick={() => { setCursor(index); setPage(label); focusScreen(); }}
                  ><span aria-hidden="true">{cursor === index ? '▶' : '·'}</span>{label}</button>
                </li>
              ))}</ul>
            )}
          </section>
        </div>
        <p className="dmg-logo"><strong>GAME BOY</strong><span>™ · DMG-01</span></p>
        <div className="dmg-controls">
          <div className="dmg-dpad" role="group" aria-label="Directional pad">
            <button type="button" data-direction="up" aria-label="Up" onClick={() => move(-1)}>▴</button>
            <button type="button" data-direction="left" aria-label="Left" onClick={() => move(-1)}>◂</button>
            <button type="button" data-direction="right" aria-label="Right" onClick={() => move(1)}>▸</button>
            <button type="button" data-direction="down" aria-label="Down" onClick={() => move(1)}>▾</button>
          </div>
          <div className="dmg-actions" role="group" aria-label="Cartridge controls">
            <button type="button" aria-label="B — Back to menu" onClick={() => setPage(null)}>B</button>
            <button type="button" aria-label="A — Open selection" onClick={() => setPage(cartridgeMenu[cursor])}>A</button>
          </div>
        </div>
        <p className="dmg-manual">D-pad / arrows to browse · A to open · B to go back</p>
        <nav className="dmg-ports" aria-label="Direct links">
          <GoalLink variantId={24} goal="project" label={project.title} href={project.href}>{project.title} ↗</GoalLink>
          <GoalLink variantId={24} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          <GoalLink variantId={24} goal="contact" label={email.label} href={email.href}>Email ↗</GoalLink>
        </nav>
        <div className="dmg-speaker" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
      </div>
    </main>
  );
}
