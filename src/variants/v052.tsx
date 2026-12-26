import { GoalLink } from '../components/GoalLink';
import { activities, coursework, earlierProjects, education, experience, lifeHappenings, profile, recentProjects, skills } from '../data/profile';
import './v052.css';

const variantId = 52;
const sections = [
  ['facts', 'Profile facts'], ['now', 'Now'], ['experience', 'Experience'], ['education', 'Education'],
  ['skills', 'Skills'], ['projects', 'Projects'], ['life', 'Life happenings'], ['contact', 'Contact & links'],
];
const facts = [
  ['Birthday', profile.facts.birthday], ['Birth date', profile.facts.birthDate],
  ['Birthplace', profile.facts.birthplace], ['Hometown', profile.facts.hometown],
  ['Location', profile.facts.location], ['Highest degree', profile.facts.highestDegree],
  ['Countries traveled', profile.facts.countriesTraveled],
  ['U.S. states and territories visited', profile.facts.usStatesAndTerritoriesVisited],
];

export default function RawHtmlIndex() {
  return (
    <main className="v052" id="v052-top">
      <header>
        <h1>{profile.name}</h1>
        <p>{profile.subtitle}</p>
        <nav aria-label="Jump to section">
          {sections.map(([id, label]) => <a key={id} href={`#v052-${id}`}>{label}</a>)}
          <GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé (PDF)</GoalLink>
          <GoalLink variantId={variantId} goal="contact" label={profile.contactLinks[0].label} href={profile.contactLinks[0].href}>Email</GoalLink>
        </nav>
      </header>
      <hr />
      <section id="v052-facts">
        <h2>Profile facts</h2>
        <p>{profile.about}</p>
        <dl>{facts.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
        <p>Roles: {profile.heroRoles.map((role) => role.replace(/^an? /, '')).join(', ')}.</p>
      </section>
      <hr />
      <section id="v052-now">
        <h2><a href={profile.nowUpdate.href}>/now</a></h2>
        <p>{profile.nowUpdate.intro} Updated <time dateTime={profile.nowUpdate.date}>{profile.nowUpdate.lastUpdated}</time>.</p>
        <ul>
          {profile.nowUpdate.items.map(({ text, link }, index) => (
            <li key={link.href}>
              {text}{' '}
              {index === 0 ? <a href={link.href}>{link.label}</a> : <GoalLink variantId={variantId} goal="project" label={link.label} href={link.href}>{link.label}</GoalLink>}
            </li>
          ))}
        </ul>
        <p>{profile.nowUpdate.contactPrompt}</p>
      </section>
      <hr />
      <section id="v052-experience">
        <h2>Experience</h2>
        <ol>
          {experience.map(({ company, title, location, dates, highlights }) => (
            <li key={company}>
              <details>
                <summary><strong>{company}</strong> — {title}, {dates}</summary>
                <p>{location}</p>
                <ul>{highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              </details>
            </li>
          ))}
        </ol>
      </section>
      <hr />
      <section id="v052-education">
        <h2>Education</h2>
        <table>
          <thead><tr><th scope="col">Degree</th><th scope="col">School</th><th scope="col">Dates</th></tr></thead>
          <tbody>{education.map(({ degree, school, dates }) => <tr key={degree}><th scope="row">{degree}</th><td>{school}</td><td>{dates}</td></tr>)}</tbody>
        </table>
        <details><summary>Coursework</summary><ul>{coursework.map((course) => <li key={course}>{course}</li>)}</ul></details>
        <details><summary>Activities</summary><dl>{activities.map(({ title, description }) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl></details>
      </section>
      <hr />
      <section id="v052-skills">
        <h2>Skills</h2>
        <dl>{skills.map(({ group, tags }) => <div key={group}><dt>{group}</dt><dd>{tags.join(', ')}</dd></div>)}</dl>
      </section>
      <hr />
      <section id="v052-projects">
        <h2>Projects</h2>
        <h3>Recent</h3>
        <ol>
          {recentProjects.map(({ id, title, description, href, tags, ...source }) => (
            <li key={id}>
              <GoalLink variantId={variantId} goal="project" label={title} href={href}>{title}</GoalLink>
              {' — '}{description} <small>[{tags.join(', ')}]</small>
              {'repoUrl' in source && <> <GoalLink variantId={variantId} goal="project" label={`${title} source`} href={source.repoUrl}>Source</GoalLink></>}
            </li>
          ))}
        </ol>
        <h3>Earlier</h3>
        <ol>
          {earlierProjects.map(({ title, description, href, tags }) => (
            <li key={title}><GoalLink variantId={variantId} goal="project" label={title} href={href}>{title}</GoalLink> — {description} <small>[{tags.join(', ')}]</small></li>
          ))}
        </ol>
      </section>
      <hr />
      <section id="v052-life">
        <h2>Life happenings</h2>
        {lifeHappenings.map(({ chapter, events }) => (
          <details key={chapter}><summary>{chapter}</summary><ul>{events.map((event) => <li key={event}>{event}</li>)}</ul></details>
        ))}
      </section>
      <hr />
      <footer id="v052-contact">
        <h2>Contact & links</h2>
        <ul>
          {profile.contactLinks.map(({ label, href }) => <li key={href}><GoalLink variantId={variantId} goal="contact" label={label} href={href}>{label}</GoalLink></li>)}
          <li><GoalLink variantId={variantId} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé (PDF)</GoalLink></li>
          <li><a href={profile.siteUrl}>Personal website</a></li>
          {profile.otherLinks.map(({ label, href }) => (
            <li key={href}>{label === '/now' ? <a href={href}>{label}</a> : (
              <GoalLink variantId={variantId} goal={label === 'Buy Me a Coffee' ? 'contact' : 'project'} label={label} href={href}>{label}</GoalLink>
            )}</li>
          ))}
        </ul>
        <p><a href="#v052-top">Back to top</a></p>
      </footer>
    </main>
  );
}
