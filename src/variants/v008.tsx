import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { experience, profile, projectById } from '../data/profile';
import './v008.css';

const plates = [
  {
    project: projectById('lirr-live'), use: 'Public transit / real-time information',
    elevation: 'M65 240H625 M100 240V146H205V240 M205 146L290 95H505L590 146V240 M205 146H590 M225 240V184H570V240 M260 184V240 M340 184V240 M420 184V240 M500 184V240 M100 165H205 M285 120H515',
    plan: 'M80 82H610V228H80Z M80 120H610 M80 190H610 M115 140H575V170H115Z M155 82V120 M225 82V120 M295 82V120 M365 190V228 M435 190V228 M505 190V228 M315 140V170 M375 140V170',
    elevationNote: 'A station canopy turns the live departure board into a building elevation.',
    planNote: 'Parallel tracks and a central island diagram the flow from station to platform.',
  },
  {
    project: projectById('reading-shelf'), use: 'Personal archive / searchable periodicals',
    elevation: 'M75 240H615 M115 240V75H575V240 M115 106H575 M115 158H575 M115 209H575 M153 158V118H176V158 M192 158V128H220V158 M234 158V115H250V158 M277 209V177H302V209 M323 209V165H350V209 M377 158V122H403V158 M428 158V115H450V158 M475 209V174H522V209',
    plan: 'M115 68H575V252H115Z M149 91H239V225H149Z M305 91H386V225H305Z M451 91H541V225H451Z M149 123H239 M149 163H239 M149 194H239 M305 123H386 M305 163H386 M305 194H386 M451 123H541 M451 163H541 M451 194H541',
    elevationNote: 'The archive is drawn as shelving, with one upright spine for each saved article.',
    planNote: 'Three rows of stacks leave long, unobstructed aisles for browsing.',
  },
  {
    project: projectById('ashar-mcp'), use: 'Assistant interface / personal records',
    elevation: 'M80 240H610 M125 240V175H245V240 M245 240V92H445V240 M445 240V175H565V240 M125 175H565 M265 122H425 M265 149H425 M265 175H425 M285 240V196H405V240 M146 196H222 M468 196H544',
    plan: 'M275 113H415V215H275Z M96 75H221V137H96Z M469 75H594V137H469Z M96 188H221V250H96Z M469 188H594V250H469Z M221 106H246V135H275 M415 135H442V106H469 M221 219H246V194H275 M415 194H442V219H469 M297 132H393V196H297Z',
    elevationNote: 'A central service core stands in for the assistant interface and its adjoining records.',
    planNote: 'Four data rooms connect to a single core. The corridors show queries moving between them.',
  },
] as const;

export default function ArchitectureMonograph() {
  const [selected, setSelected] = useState(0);
  const [view, setView] = useState<'elevation' | 'plan'>('elevation');
  const plate = plates[selected];
  const number = String(selected + 1).padStart(2, '0');
  const elevation = view === 'elevation';
  const drawing = `${elevation ? 'ELEV.' : 'PLAN'} ${number}`;
  const scale = elevation ? '1:100' : '1:200';
  const email = profile.contactLinks.find(({ label }) => label === 'Email');

  return (
    <main className="v008-monograph">
      <div className="volume">
        <header className="register">
          <span>AF / Drawing Office</span><span>Monograph 08 · Selected Systems</span>
          <nav aria-label="Studio quick links">
            <GoalLink variantId={8} goal="project" label={plates[0].project.title} href={plates[0].project.href}>Featured project ↗</GoalLink>
            <GoalLink variantId={8} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
            {email && <GoalLink variantId={8} goal="contact" label={email.label} href={email.href}>Email ↗</GoalLink>}
          </nav>
        </header>
        <div className="intro">
          <h1>Systems<br />in section<span>.</span></h1>
          <p><strong>{profile.name}</strong><br />An architectural reading of three working software systems.</p>
        </div>
        <div className="controls">
          <fieldset>
            <legend>Drawing index</legend>
            {plates.map(({ project }, index) => (
              <label key={project.id}><input type="radio" name="v008-plate" checked={index === selected} onChange={() => setSelected(index)} /><span>0{index + 1} · {project.title}</span></label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Projection</legend>
            <label><input type="radio" name="v008-view" checked={elevation} onChange={() => setView('elevation')} /><span>Elevation</span></label>
            <label><input type="radio" name="v008-view" checked={!elevation} onChange={() => setView('plan')} /><span>Site plan</span></label>
          </fieldset>
        </div>
        <figure className="plate">
          <div className="rail"><span>{drawing}</span><span>Graphic scale {scale} · Concept drawing</span></div>
          <div className="sheet">
            <svg className="drawing" role="img" aria-labelledby="v008-description" viewBox="0 0 690 316">
              <title id="v008-description">{plate.project.title}: {elevation ? plate.elevationNote : plate.planNote}</title>
              <path className="guide" d="M55 45H635 M55 275H635 M55 42V279 M635 42V279 M55 275h160 M55 268v14 M95 271v8 M135 268v14 M175 271v8 M215 268v14 M650 45V275 M645 45h10 M645 275h10" />
              <path className="construction" d={elevation ? plate.elevation : plate.plan} />
              <g className="dimensions" aria-hidden="true">
                <text x="54" y="303">0</text><text x="125" y="303">{elevation ? '5' : '10'}</text><text x="200" y="303">{elevation ? '10 m' : '20 m'}</text>
                <text x="56" y="30">A</text><text x="625" y="30">A′</text>
              </g>
            </svg>
          </div>
          <figcaption>
            <div className="caption">
              <p className="code">Plate {number} / {drawing}</p>
              <h2>{plate.project.title}</h2>
              <p>{elevation ? plate.elevationNote : plate.planNote}</p>
              <p>{plate.project.description}</p>
            </div>
            <dl className="specs">
              <div><dt>Program</dt><dd>{plate.use}</dd></div>
              <div><dt>Materials</dt><dd>{plate.project.tags.join(' / ')}</dd></div>
              <div><dt>Scale</dt><dd>{scale} / illustrative</dd></div>
              <div><dt>File</dt><dd><GoalLink variantId={8} goal="project" label={plate.project.title} href={plate.project.href}>Open project ↗</GoalLink></dd></div>
            </dl>
          </figcaption>
        </figure>
        <footer className="studio">
          <div><p className="code">Practice / Inquiries</p><h2>Drawing office</h2><p>{experience[0].title} · {experience[0].company} · {profile.facts.location}</p></div>
          <nav aria-label="Studio contact">
            {profile.contactLinks.slice(0, 3).map(({ label, href }) => (
              <GoalLink key={label} variantId={8} goal="contact" label={label} href={href}>{label} ↗</GoalLink>
            ))}
          </nav>
        </footer>
      </div>
    </main>
  );
}
