import { useState, type ReactNode } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, recentProjects } from '../data/profile';
import './v007.css';

const wings = ['All Wings', 'Work & Systems', 'Projects', 'Life & Study'] as const;
type Wing = (typeof wings)[number];

type Exhibit = {
  number: string;
  wing: Exclude<Wing, 'All Wings'>;
  title: string;
  medium: string;
  label: ReactNode;
};

const [leadProject] = recentProjects;
const travel = recentProjects.find(({ id }) => id === 'ashar-travel');
const email = profile.contactLinks.find(({ label }) => label === 'Email');
const { facts } = profile;

const exhibits: Exhibit[] = [
  ...experience.slice(0, 3).map(({ company, title, location, highlights }, index) => ({
    number: `01.0${index + 1}`,
    wing: 'Work & Systems' as const,
    title: company,
    medium: `${title} · ${location}`,
    label: highlights[0],
  })),
  ...recentProjects.slice(0, 4).map(({ title, href, description, tags }, index) => ({
    number: `02.0${index + 1}`,
    wing: 'Projects' as const,
    title,
    medium: tags.join(' · '),
    label: <>{description} <GoalLink variantId={7} goal="project" label={title} href={href}>View artifact ↗</GoalLink></>,
  })),
  {
    number: '03.01',
    wing: 'Life & Study',
    title: 'From Karachi to Long Island',
    medium: 'Biographical record',
    label: profile.about,
  },
  {
    number: '03.02',
    wing: 'Life & Study',
    title: 'The MIT years',
    medium: 'Academic record · Cambridge, Massachusetts',
    label: <ul>{education.slice(0, 2).map(({ degree, dates }) => <li key={degree}>{degree} <span>({dates})</span></li>)}</ul>,
  },
  {
    number: '03.03',
    wing: 'Life & Study',
    title: 'A record of departures',
    medium: 'Digital map & travel register',
    label: <>{facts.countriesTraveled} countries and {facts.usStatesAndTerritoriesVisited} U.S. states and territories visited. {travel && <GoalLink variantId={7} goal="project" label={travel.title} href={travel.href}>View the map ↗</GoalLink>}</>,
  },
];

export default function ExhibitionCatalog() {
  const [wing, setWing] = useState<Wing>('All Wings');
  const collection = wing === 'All Wings' ? exhibits : exhibits.filter((exhibit) => exhibit.wing === wing);

  return (
    <main className="v007-museum">
      <div className="catalog">
        <header className="register">
          <span>Personal Collections / Exhibition 07</span>
          <nav aria-label="Catalog quick links">
            <GoalLink variantId={7} goal="project" label={leadProject.title} href={leadProject.href}>{leadProject.title} ↗</GoalLink>
            <GoalLink variantId={7} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
            {email && <GoalLink variantId={7} goal="contact" label={email.label} href={email.href}>Email ↗</GoalLink>}
          </nav>
        </header>

        <div className="entrance">
          <div className="intro">
            <p className="rubric"><span className="dot" aria-hidden="true" /> Exhibition catalog · Online viewing room</p>
            <h1>Collected<br />Works<span>.</span></h1>
            <p className="name">{profile.name}</p>
            <p className="standfirst">An exhibition of software, education, and travel, assembled from the work and life of a software engineer.</p>
          </div>
          <figure className="plate">
            <div className="mat"><img src={profile.photos.portrait} width="1000" height="1400" alt={profile.name} /></div>
            <figcaption>
              <span className="rubric">Plate 01 · Portrait of the subject</span>
              <p>The entrance portrait introduces Farooq before the visitor encounters the work in the galleries.</p>
            </figcaption>
          </figure>
        </div>

        <section className="collection" aria-labelledby="v007-collection">
          <div className="gallery-head">
            <div><p className="rubric">Object index / 01–03</p><h2 id="v007-collection">The galleries</h2></div>
            <p aria-live="polite" className="count">{wing} · {collection.length} on view</p>
          </div>
          <fieldset className="wings">
            <legend>Visit a wing</legend>
            {wings.map((option) => (
              <label key={option}><input type="radio" name="v007-wing" checked={option === wing} onChange={() => setWing(option)} /><span>{option}</span></label>
            ))}
          </fieldset>
          <div className="labels">
            {collection.map(({ number, wing, title, medium, label }) => (
              <article className="placard" key={number}>
                <header className="rubric"><span>ACC. {number}</span><span>{wing}</span></header>
                <h3>{title}</h3>
                <p className="medium">{medium}</p>
                <div className="description">{label}</div>
              </article>
            ))}
          </div>
        </section>

        <footer className="inquiries">
          <div><p className="rubric">Catalog inquiries</p><h2>Correspondence</h2><p>{profile.nowUpdate.contactPrompt}</p></div>
          <nav aria-label="Catalog contact">
            {profile.contactLinks.map(({ label, href }) => (
              <GoalLink key={label} variantId={7} goal="contact" label={label} href={href}>{label} ↗</GoalLink>
            ))}
          </nav>
        </footer>
      </div>
    </main>
  );
}
