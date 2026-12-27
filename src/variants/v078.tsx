import { GoalLink } from '../components/GoalLink';
import { activities, education, experience, profile, projectById } from '../data/profile';
import './v078.css';

const sections = [
  ['early-life', 'Early life and education'], ['career', 'Career'], ['projects', 'Selected projects'],
  ['activities', 'Activities'], ['references', 'References'], ['external', 'External links'],
] as const;
const featured = projectById('lirr-live');
const travel = projectById('ashar-travel');
const sources = [
  { title: 'Ashar Farooq — personal website', href: profile.siteUrl },
  { title: 'Farooq, Ashar — résumé', href: profile.resumeUrl },
  { title: featured.title, href: featured.href },
  { title: projectById('reading-shelf').title, href: projectById('reading-shelf').href },
  { title: travel.title, href: travel.href },
] as const;

function Citation({ number }: { number: number }) {
  return <sup><a href={`#wiki78-ref-${number}`} aria-label={`Reference ${number}`}>[{number}]</a></sup>;
}

export default function Biography() {
  return (
    <main className="wiki78">
      <header className="mast"><span aria-hidden="true">W</span><div><strong>Wikipedia</strong><small>The Free Encyclopedia</small></div></header>
      <div className="layout">
        <nav className="contents" aria-label="Contents"><strong>Contents</strong><a href="#wiki78-start">(Top)</a>{sections.map(([id, name]) => <a key={id} href={`#wiki78-${id}`}>{name}</a>)}</nav>
        <article id="wiki78-start" className="article">
          <h1>{profile.name}</h1>
          <div className="from"><span>From Wikipedia, the free encyclopedia</span><small>Portfolio recreation · not a Wikipedia article</small></div>
          <aside className="infobox" aria-label="Biographical information">
            <strong>{profile.name}</strong>
            <figure><img src={profile.photos.portrait} alt={profile.name} /><figcaption>{profile.name}</figcaption></figure>
            <dl>
              <dt>Born</dt><dd><time dateTime={profile.facts.birthDate}>{profile.facts.birthday}, {profile.facts.birthDate.slice(0, 4)}</time></dd>
              <dt>Birthplace</dt><dd>{profile.facts.birthplace}</dd>
              <dt>Alma mater</dt><dd>Massachusetts Institute of Technology (BS, MEng)</dd>
              <dt>Occupation</dt><dd>AI software engineer</dd>
              <dt>Known for</dt><dd>{featured.title}; AI agent infrastructure</dd>
              <dt>Website</dt><dd><a href={profile.siteUrl}>{new URL(profile.siteUrl).hostname} ↗</a></dd>
              <dt>Résumé</dt><dd><GoalLink variantId={78} goal="resume" label="Résumé" href={profile.resumeUrl}>PDF ↗</GoalLink></dd>
              <dt>Contact</dt><dd><GoalLink variantId={78} goal="contact" label="Email" href={profile.contactLinks[0].href}>Email ↗</GoalLink></dd>
            </dl>
          </aside>
          <p><b>{profile.name}</b> is an AI software engineer from {profile.facts.birthplace} and {profile.facts.location}. He works at {experience[0].company} and has developed several public-facing web tools, including <GoalLink variantId={78} goal="project" label={featured.title} href={featured.href}>{featured.title}</GoalLink>.<Citation number={1} /><Citation number={3} /></p>
          <section id="wiki78-early-life">
            <h2>Early life and education</h2>
            <p>Farooq was born in {profile.facts.birthplace} and grew up in {profile.facts.hometown}. He attended Walt Whitman High School before studying at the Massachusetts Institute of Technology.<Citation number={1} /></p>
            <ul>{education.slice(0, 2).map((item) => <li key={item.degree}>{item.degree} ({item.dates})<Citation number={2} /></li>)}</ul>
          </section>
          <section id="wiki78-career">
            <h2>Career</h2>
            <p>Farooq is a {experience[0].title} at {experience[0].company}, where he works on AI agents and infrastructure. He previously worked at {experience[1].company} in full-stack and infrastructure engineering.<Citation number={2} /></p>
            <ul>{experience.slice(2).map((role) => <li key={role.company}>{role.company} — {role.title} ({role.dates})</li>)}</ul>
          </section>
          <section id="wiki78-projects">
            <h2>Selected projects</h2>
            <ul>{[featured, projectById('reading-shelf'), travel].map((item, index) => <li key={item.id}><GoalLink variantId={78} goal="project" label={item.title} href={item.href}>{item.title}</GoalLink> — {item.description}<Citation number={index + 3} /></li>)}</ul>
          </section>
          <section id="wiki78-activities">
            <h2>Activities</h2>
            <p>At MIT, Farooq taught introductory Python and worked on research with the Digital Humanities Lab. {activities[8].description.replace(/^Have/, 'He has')} He has visited {profile.facts.countriesTraveled} countries and {profile.facts.usStatesAndTerritoriesVisited} U.S. states and territories.<Citation number={1} /><Citation number={5} /></p>
          </section>
          <section id="wiki78-references" className="references">
            <h2>References</h2>
            <ol>{sources.map((source, index) => <li key={source.href} id={`wiki78-ref-${index + 1}`}>{index === 1 ? <GoalLink variantId={78} goal="resume" label="Résumé" href={source.href}>{source.title}</GoalLink> : <a href={source.href}>{source.title}</a>}</li>)}</ol>
          </section>
          <section id="wiki78-external">
            <h2>External links</h2>
            <ul><li><a href={profile.siteUrl}>Official website</a></li>{profile.contactLinks.slice(0, 3).map((link) => <li key={link.href}><GoalLink variantId={78} goal="contact" label={link.label} href={link.href}>{link.label}</GoalLink></li>)}</ul>
          </section>
        </article>
      </div>
    </main>
  );
}
