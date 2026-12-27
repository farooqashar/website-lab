import { useState, type CSSProperties } from 'react';
import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, recentProjects, skills } from '../data/profile';
import './v037.css';

const id = 37;

const families = {
  lang: ['Languages', '#ffb3ba'],
  web: ['Frontend & backend', '#ffd59e'],
  ai: ['AI', '#fff2a8'],
  cloud: ['Cloud & infra', '#c6f1b4'],
  proj: ['Projects', '#aee3f5'],
  work: ['Roles', '#c9c3fa'],
  edu: ['Education', '#f4c2ee'],
  life: ['Milestones', '#e3ddd0'],
} as const;
type Family = keyof typeof families;

interface Element {
  symbol: string;
  name: string;
  family: Family;
  detail: string;
  href?: string;
}

const skill = (family: Family, group: (typeof skills)[number]['group'], pairs: [symbol: string, name: string][]): Element[] =>
  pairs.map(([symbol, name]) => ({ symbol, name, family, detail: `Part of the ${group} toolkit.` }));

const projectSymbols: Record<(typeof recentProjects)[number]['id'], string> = {
  'lirr-live': 'Lr', 'reading-shelf': 'Rs', 'tried-stack-tools': 'Ra', 'ashar-mcp': 'Mc', ashistant: 'Ab', 'ashar-cli': 'Cl', 'ashar-things': 'Th', 'birthday-haul': 'Bh', 'ashar-travel': 'Tv',
  'ai-evals': 'Ev', otrace: 'Ot', 'decision-whiteboard': 'Wb', 'bifrost-gateway': 'Gw',
};
const companySymbols: Record<(typeof experience)[number]['company'], string> = { SantAI: 'Sa', Dispel: 'Di', Uliza: 'Ul', Flowcode: 'Fc', Memorang: 'Me', 'MIT Digital Humanities Lab': 'Dh', elphi: 'El' };

const elements: readonly Element[] = [
  ...skill('lang', 'Languages', [['Py', 'Python'], ['Ts', 'TypeScript'], ['Js', 'JavaScript'], ['Ht', 'HTML/CSS'], ['Sq', 'SQL'], ['Bs', 'Bash'], ['Jv', 'Java'], ['C+', 'C++']]),
  ...skill('web', 'Frontend', [['Re', 'React'], ['Nx', 'Next.js'], ['Vu', 'Vue.js'], ['Sk', 'SvelteKit'], ['Vi', 'Vite']]),
  ...skill('web', 'Backend', [['No', 'Node.js'], ['Ex', 'Express'], ['Ws', 'WebSockets'], ['Fk', 'Flask'], ['Dj', 'Django'], ['Rt', 'REST APIs']]),
  ...skill('ai', 'AI', [['Ag', 'AI agents'], ['Rg', 'RAG'], ['Kb', 'Knowledge bases'], ['Mp', 'MCP servers'], ['Pe', 'Prompt engineering'], ['Wf', 'Workflow design'], ['Ca', 'Coding agents'], ['Dl', 'Deep learning'], ['Le', 'LLM evaluation']]),
  ...skill('cloud', 'Cloud', [['Aw', 'AWS'], ['Az', 'Azure'], ['Gc', 'Google Cloud'], ['Oc', 'Oracle Cloud'], ['Ak', 'Akamai'], ['Cf', 'Cloudflare'], ['Vc', 'Vercel'], ['Nf', 'Netlify'], ['Rd', 'Render'], ['Hk', 'Heroku']]),
  ...recentProjects.map((project): Element => ({ symbol: projectSymbols[project.id], name: project.title, family: 'proj', detail: project.description, href: project.href })),
  ...[...experience].reverse().map((job): Element => ({ symbol: companySymbols[job.company], name: job.company, family: 'work', detail: `${job.title}, ${job.dates}. ${job.highlights[0]}.` })),
  ...[...education].reverse().map((item, index): Element => ({ symbol: ['Hs', 'Sb', 'Mg'][index], name: ['High school', 'MIT B.S.', 'MIT MEng'][index], family: 'edu', detail: `${item.degree}. ${item.school} (${item.dates}).` })),
  { symbol: 'Kh', name: 'Karachi', family: 'life', detail: 'Born September 27, 2000 in Karachi, Pakistan.' },
  { symbol: 'Li', name: 'Long Island', family: 'life', detail: 'Moved to Huntington Station, NY in January 2009.' },
  { symbol: 'Us', name: 'Citizen', family: 'life', detail: 'Became a United States citizen.' },
  { symbol: 'Va', name: 'Valedictorian', family: 'life', detail: 'Delivered the high school valedictorian speech.' },
  { symbol: 'Ct', name: `${profile.facts.countriesTraveled} countries`, family: 'life', detail: `${profile.facts.countriesTraveled} countries and ${profile.facts.usStatesAndTerritoriesVisited} US states and territories visited.` },
  { symbol: 'Cp', name: 'Couponing', family: 'life', detail: 'A self-described extreme couponer.' },
];

const full = Array.from({ length: 18 }, (_, i) => i + 1);

/** Grid position of each atomic number in an 18-column periodic layout. */
const slots = [[1, 18], [1, 2, 13, 14, 15, 16, 17, 18], [1, 2, 13, 14, 15, 16, 17, 18], full, full, full]
  .flatMap((columns, row) => columns.map((column) => ({ row: row + 1, column })));

export default function PeriodicTable() {
  const [family, setFamily] = useState<Family | null>(null);
  const [selected, setSelected] = useState(elements.findIndex((item) => item.symbol === 'Sa'));
  const element = elements[selected];

  return (
    <main className="v37">
      <header className="v37-head">
        <h1>The Periodic Table of <em>{profile.name}</em></h1>
        <p>{profile.subtitle}</p>
        <nav aria-label="Primary links">
          <GoalLink variantId={id} goal="resume" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          {profile.contactLinks.slice(0, 3).map(({ label, href }) => <GoalLink key={label} variantId={id} goal="contact" label={label} href={href}>{label}</GoalLink>)}
        </nav>
      </header>

      <div className="v37-families" role="group" aria-label="Element families">
        <button type="button" aria-pressed={!family} onClick={() => setFamily(null)}>All {elements.length}</button>
        {(Object.keys(families) as Family[]).map((key) => (
          <button type="button" key={key} aria-pressed={family === key} style={{ '--tile': families[key][1] } as CSSProperties} onClick={() => setFamily(family === key ? null : key)}>{families[key][0]}</button>
        ))}
      </div>

      <div className="v37-scroll">
        <ol className="v37-table">
          {elements.map((item, index) => (
            <li key={item.symbol} style={{ gridRow: slots[index].row, gridColumn: slots[index].column }}>
              <button type="button" aria-pressed={selected === index} data-dim={family !== null && item.family !== family} style={{ '--tile': families[item.family][1] } as CSSProperties} onClick={() => setSelected(index)} aria-label={`${item.name}, ${families[item.family][0]}`}>
                <small>{index + 1}</small>
                <strong>{item.symbol}</strong>
                <span>{item.name}</span>
              </button>
            </li>
          ))}
          <li className="v37-card" style={{ '--tile': families[element.family][1] } as CSSProperties} aria-live="polite">
            <div>
              <small>No. {selected + 1} · {families[element.family][0]}</small>
              <strong>{element.symbol}</strong>
            </div>
            <div>
              <h2>{element.name}</h2>
              <p>{element.detail}</p>
              {element.href && <GoalLink variantId={id} goal="project" label={element.name} href={element.href}>Run the experiment ↗</GoalLink>}
            </div>
          </li>
        </ol>
      </div>

      <section className="v37-compounds" aria-labelledby="v37-compounds">
        <h2 id="v37-compounds">Known compounds (projects)</h2>
        <ul>{recentProjects.map(({ id: key, title, href, tags }) => <li key={key}><GoalLink variantId={id} goal="project" label={title} href={href}><b>{projectSymbols[key]}</b> {title}</GoalLink><span>{tags.join(' + ')}</span></li>)}</ul>
      </section>
    </main>
  );
}
