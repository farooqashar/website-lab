import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { GoalLink } from '../components/GoalLink';
import { experience, profile, recentProjects } from '../data/profile';
import { addSignature, loadGuestbook } from './v021-guestbook';
import './v021.css';

const storageKey = 'website-lab:v021:guestbook';

export default function GeoCitiesShrine() {
  const [guestbook, setGuestbook] = useState(() => loadGuestbook(() => localStorage.getItem(storageKey)));
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');
  const [visits, setVisits] = useState(1);
  const counted = useRef(false);
  const email = profile.contactLinks[0];

  useEffect(() => {
    if (counted.current) return;
    counted.current = true;
    try {
      const key = 'website-lab:v021:visits';
      const next = (Number(localStorage.getItem(key)) || 0) + 1;
      localStorage.setItem(key, String(next));
      setVisits(next);
    } catch { /* Without storage, show only the current visit. */ }
  }, []);

  function sign(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const saved = loadGuestbook(() => localStorage.getItem(storageKey), guestbook);
    const next = addSignature(saved, name, message);
    if (!next) { setNotice('Please leave both a handle and a message.'); return; }
    setName('');
    setMessage('');
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setNotice('You signed the guestbook!');
    } catch {
      setNotice('Signed for this visit only; browser storage is unavailable.');
    }
    setGuestbook(next);
  }

  return (
    <main className="v021">
      <header className="shrine-masthead">
        <p>✦ HOMEPAGE NETWORK / EST. ON THE WORLD WIDE WEB ✦</p>
        <h1>{profile.name}<br /><i>in cyberspace</i></h1>
        <div className="shrine-ticker"><span>⚠ Under construction forever · New links added · Sign my guestbook! ⚠</span></div>
      </header>
      <div className="shrine-grid">
        <aside className="shrine-sidebar">
          <nav className="shrine-site-map" aria-label="Site map">
            <p aria-hidden="true">§ SITE MAP §</p>
            <a href="#v021-home">01 / Home</a>
            <a href="#v021-links">02 / Cool links</a>
            <a href="#v021-guestbook">03 / Guestbook</a>
            <GoalLink variantId={21} goal="resume" label="Résumé" href={profile.resumeUrl}>04 / Résumé.pdf</GoalLink>
            <GoalLink variantId={21} goal="contact" label={email.label} href={email.href}>05 / E-mail me</GoalLink>
          </nav>
          <div className="shrine-extras">
            <div className="shrine-counter">
              <small>LOCAL HIT COUNTER</small>
              <output>{String(visits).padStart(6, '0')}</output>
            </div>
            <div className="shrine-badges"><span>☕ HTML<br />POWERED</span><span>✉ NO<br />COOKIES</span><span>★ MADE<br />BY HAND</span></div>
          </div>
        </aside>
        <div className="shrine-content">
          <section id="v021-home">
            <h2>Welcome, web traveler!</h2>
            <img src={profile.photos.avatar} alt={profile.name} width="112" height="112" />
            <p className="shrine-headline">{profile.headline}</p>
            <p>{profile.about}</p>
            <p>Currently building at <b>{experience[0].company}</b>.</p>
          </section>
          <section id="v021-links">
            <h2>★ Ashar’s cool links ★</h2>
            <ul>{recentProjects.slice(0, 4).map(({ id, title, href }) => (
              <li key={id}><GoalLink variantId={21} goal="project" label={title} href={href}>{title} ↗</GoalLink></li>
            ))}</ul>
            <p>{profile.otherLinks.slice(2, 4).map(({ label, href }) => <a key={label} href={href}>{label} ↗</a>)}</p>
          </section>
          <section id="v021-guestbook">
            <h2>✎ Leave your mark</h2>
            <p>Your signature stays in this browser.</p>
            <form onSubmit={sign}>
              <label>Handle<input value={name} maxLength={40} onChange={(event) => setName(event.target.value)} /></label>
              <label>Message<textarea value={message} maxLength={240} rows={2} onChange={(event) => setMessage(event.target.value)} /></label>
              <button type="submit">Sign the guestbook!</button>
              <span role="status">{notice}</span>
            </form>
            {guestbook.length === 0 ? <p>No signatures yet. You could be the first!</p> : (
              <ul className="shrine-signatures">{guestbook.map((entry, index) => <li key={index}><strong>{entry.name}</strong> — {entry.message}</li>)}</ul>
            )}
          </section>
        </div>
      </div>
      <footer className="shrine-ring">
        <p>⟡ MEMBER OF THE WEBSITE LAB WEB RING ⟡</p>
        <nav aria-label="Web ring"><Link to="/v/20">« Prev site</Link><Link to="/">Ring index</Link><Link to="/v/22">Next site »</Link></nav>
      </footer>
    </main>
  );
}
