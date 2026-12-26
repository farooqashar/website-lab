import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, experience, profile, recentProjects } from '../data/profile';
import './v076.css';

const tracks = recentProjects.slice(0, 6);

function SkipIcon({ previous = false }: { previous?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" fill="currentColor"><path d={previous ? 'M4 4h2v12H4zm12 0v12L7 10z' : 'M14 4h2v12h-2zM4 4l9 6-9 6z'} /></svg>;
}

export default function ArtistProfile() {
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const track = tracks[selected];

  function play(index: number) {
    setPlaying(index !== selected || !playing);
    setSelected(index);
  }

  function skip(step: number) {
    setSelected((current) => (current + step + tracks.length) % tracks.length);
    setPlaying(true);
  }

  return (
    <main className="spot76">
      <div className="artist">
        <nav className="nav" aria-label="Artist sections"><strong>◉ Portfolio Sessions</strong><a href="#spot76-popular">Popular</a><a href="#spot76-releases">Discography</a><a href="#spot76-about">About</a></nav>
        <header className="hero">
          <img src={profile.photos.hero} alt="" />
          <div><p><span aria-hidden="true">✓</span> Verified Artist</p><h1>{profile.name}</h1><p>{profile.facts.countriesTraveled} countries · {recentProjects.length + earlierProjects.length}+ projects · MIT EECS</p></div>
        </header>
        <div className="body">
          <div className="artist-actions">
            <button className="play" type="button" aria-label={playing ? 'Pause selected project' : 'Play selected project'} onClick={() => play(selected)}>{playing ? 'Ⅱ' : '▶'}</button>
            <GoalLink variantId={76} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé</GoalLink>
            <GoalLink variantId={76} goal="contact" label="Email" href={profile.contactLinks[0].href}>Email</GoalLink>
            <span>PORTFOLIO IN TRACKS</span>
          </div>
          <section className="player" aria-label="Project player">
            <span className="art" style={{ backgroundColor: track.color }} aria-hidden="true">{track.glyph}</span>
            <div className="now" aria-live="polite"><strong>{track.title}</strong><small>{playing ? 'Now featuring' : 'Ready to explore'} · Project preview, no audio</small></div>
            <div className="controls"><button type="button" aria-label="Previous track" onClick={() => skip(-1)}><SkipIcon previous /></button><button className="play" type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={() => play(selected)}>{playing ? 'Ⅱ' : '▶'}</button><button type="button" aria-label="Next track" onClick={() => skip(1)}><SkipIcon /></button></div>
            <GoalLink variantId={76} goal="project" label={track.title} href={track.href}>Open ↗</GoalLink>
          </section>
          <section id="spot76-popular">
            <h2>Popular</h2>
            <ol className="tracks">{tracks.map((item, index) => (
              <li key={item.id} data-current={selected === index}>
                <button type="button" className="track-select" aria-label={playing && selected === index ? `Pause ${item.title}` : `Play ${item.title}`} onClick={() => play(index)}>{playing && selected === index ? 'Ⅱ' : index + 1}</button>
                <span className="art" style={{ backgroundColor: item.color }} aria-hidden="true">{item.glyph}</span>
                <div><strong>{item.title}</strong><small>{item.tags.join(' · ')}</small></div>
                <GoalLink variantId={76} goal="project" label={item.title} href={item.href}>{item.linkLabel} ↗</GoalLink>
              </li>
            ))}</ol>
          </section>
          <section id="spot76-releases">
            <h2>Discography</h2>
            <div className="releases">
              <details><summary><span className="cover studio">01 / STUDIO</span><strong>Engineering Sessions</strong><small>Work · {experience.length} roles</small></summary><ul>{experience.map((role) => <li key={role.company}><strong>{role.company}</strong><br />{role.title} · {role.dates}</li>)}</ul></details>
              <details><summary><span className="cover archive">02 / ARCHIVE</span><strong>The Early Tapes</strong><small>Earlier projects · {earlierProjects.length} tracks</small></summary><ul>{earlierProjects.map((item) => <li key={item.title}><GoalLink variantId={76} goal="project" label={item.title} href={item.href}>{item.title} ↗</GoalLink></li>)}</ul></details>
            </div>
          </section>
          <section id="spot76-about" className="about">
            <img src={profile.photos.avatar} alt="" />
            <div><h2>About</h2><p>{profile.about}</p>
              <nav aria-label="About links"><GoalLink variantId={76} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>{profile.contactLinks.slice(0, 3).map((link) => <GoalLink key={link.label} variantId={76} goal="contact" label={link.label} href={link.href}>{link.label} ↗</GoalLink>)}</nav>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
