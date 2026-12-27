import { useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, education, experience, profile, projectById, recentProjects, skills } from '../data/profile';
import './v095.css';

const endpoints = [
  { name: 'Profile', path: '/v1/profile', method: 'GET', description: 'Retrieve the engineer behind the shipped work.', parameter: 'include', options: ['summary', 'education'] },
  { name: 'Experience', path: '/v1/experience', method: 'GET', description: 'List roles and the outcomes delivered in each one.', parameter: 'scope', options: ['all', 'current'] },
  { name: 'Projects', path: '/v1/projects', method: 'GET', description: 'Browse recent releases or inspect a few builds from the archive.', parameter: 'collection', options: ['recent', 'archive'] },
  { name: 'Skills', path: '/v1/skills', method: 'GET', description: 'Explore the stack, from languages to AI workflows and cloud tools.', parameter: 'group', options: ['all', ...skills.map(({ group }) => group)] },
  { name: 'Contact', path: '/v1/contact', method: 'POST', description: 'Find the right route for a note or a meeting. This demo does not send anything.', parameter: 'channel', options: ['email', 'meeting'] },
] as const;

const languages = ['cURL', 'TypeScript', 'Python'] as const;
type Language = (typeof languages)[number];
type Endpoint = (typeof endpoints)[number];
const email = profile.contactLinks[0];
const meeting = profile.contactLinks[6];

function makeSample(endpoint: Endpoint, option: string, language: Language) {
  const base = `https://profile.example${endpoint.path}`;
  if (endpoint.method === 'POST') {
    if (language === 'cURL') return `curl -X POST '${base}' \\\n  -H 'Content-Type: application/json' \\\n  -d '{"channel":"${option}"}'`;
    if (language === 'TypeScript') return `const response = await fetch("${base}", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify({ channel: "${option}" }),\n});\nconsole.log(await response.json());`;
    return `import requests\n\nresponse = requests.post(\n    "${base}",\n    json={"channel": "${option}"},\n)\nprint(response.json())`;
  }

  const url = `${base}?${new URLSearchParams({ [endpoint.parameter]: option })}`;
  if (language === 'cURL') return `curl '${url}'`;
  if (language === 'TypeScript') return `const response = await fetch("${url}");\nconsole.log(await response.json());`;
  return `import requests\n\nresponse = requests.get("${url}")\nprint(response.json())`;
}

function makeResponse(endpoint: Endpoint, option: string) {
  switch (endpoint.name) {
    case 'Profile':
      return { name: profile.name, headline: profile.headline, location: profile.facts.location, resume: profile.resumeUrl, ...(option === 'education' ? { education: education.slice(0, 2) } : {}) };
    case 'Experience':
      return { roles: option === 'current' ? experience.slice(0, 1) : experience };
    case 'Projects':
      return { projects: (option === 'archive' ? earlierProjects : recentProjects).slice(0, 3).map(({ title, description, href, tags }) => ({ title, description, href, tags })) };
    case 'Skills':
      return { skills: option === 'all' ? skills : skills.filter(({ group }) => group === option) };
    case 'Contact': {
      const link = option === 'meeting' ? meeting : email;
      return { channel: option, label: link.label, href: link.href, messageSent: false };
    }
  }
}

export default function ProfileApiDocs() {
  const [active, setActive] = useState(0);
  const [option, setOption] = useState<string>(endpoints[0].options[0]);
  const [language, setLanguage] = useState<Language>('cURL');
  const [copyResult, setCopyResult] = useState<{ sample: string; message: string } | null>(null);
  const endpoint = endpoints[active];
  const sample = makeSample(endpoint, option, language);
  const response = JSON.stringify(makeResponse(endpoint, option), null, 2);
  const link = option === 'meeting' ? meeting : email;

  function choose(index: number) {
    setActive(index);
    setOption(endpoints[index].options[0]);
    setCopyResult(null);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(sample);
      setCopyResult({ sample, message: 'Request copied.' });
    } catch {
      setCopyResult({ sample, message: 'Clipboard unavailable. Select the request text to copy it manually.' });
    }
  }

  return (
    <main className="v095-root">
      <header className="v095-header">
        <div><b>af</b><span>Farooq <strong>Developers</strong></span></div>
        <nav aria-label="Profile shortcuts">
          <GoalLink variantId={95} goal="project" label={projectById('lirr-live').title} href={projectById('lirr-live').href}>Live project ↗</GoalLink>
          <GoalLink variantId={95} goal="resume" label="View résumé" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          <GoalLink variantId={95} goal="contact" label="Email Ashar" href={email.href}>Contact ↗</GoalLink>
        </nav>
      </header>
      <div className="v095-layout">
        <nav className="v095-rail" aria-label="API endpoints">
          <p>PROFILE API <b>v1</b></p>
          {endpoints.map((entry, index) => <button type="button" key={entry.path} aria-current={active === index ? 'page' : undefined} onClick={() => choose(index)}>
            <span data-method={entry.method}>{entry.method}</span> {entry.path}
          </button>)}
        </nav>
        <section className="v095-reference" aria-labelledby="v095-title">
          <p className="v095-kicker">Guides / API Reference</p>
          <h1 id="v095-title">{endpoint.name} API</h1>
          <p className="v095-lede">{endpoint.description}</p>
          <p className="v095-route"><b data-method={endpoint.method}>{endpoint.method}</b> <code>{endpoint.path}</code></p>
          <h2>{endpoint.method === 'POST' ? 'Request body' : 'Query parameters'}</h2>
          <label className="v095-field" htmlFor="v095-parameter"><code>{endpoint.parameter}</code> <span>enum</span></label>
          <select id="v095-parameter" value={option} onChange={(event) => { setOption(event.currentTarget.value); setCopyResult(null); }}>
            {endpoint.options.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
          <p className="v095-note">Change the parameter to update the sample request and response.</p>
          <p className="v095-notice"><strong>Local demo</strong> · JSON is generated from the portfolio. The example host is not a live API.</p>
        </section>
        <aside className="v095-examples" aria-label="Request and response examples">
          <section className="v095-codebox" aria-labelledby="v095-request">
            <div className="v095-codebar"><h2 id="v095-request">Example request</h2><button type="button" onClick={copy}>Copy</button></div>
            <div className="v095-languages" role="group" aria-label="Sample language">{languages.map((entry) => (
              <button type="button" key={entry} aria-pressed={language === entry} onClick={() => { setLanguage(entry); setCopyResult(null); }}>{entry}</button>
            ))}</div>
            <pre tabIndex={0} aria-label="Request code"><code>{sample}</code></pre>
            <p className="v095-copy-status" role="status">{copyResult?.sample === sample ? copyResult.message : ''}</p>
          </section>
          <section className="v095-codebox" aria-labelledby="v095-response">
            <div className="v095-codebar"><h2 id="v095-response">Example response</h2><small>JSON</small></div>
            <pre tabIndex={0} aria-label="JSON response"><code>{response}</code></pre>
          </section>
        </aside>
        <section className="v095-reference v095-browse" aria-labelledby="v095-browse">
          <h2 id="v095-browse">Browse the response</h2>
          {endpoint.name === 'Profile' && <p>{profile.name} · {profile.headline}{option === 'education' && <><br />{education[0].degree}</>}</p>}
          {endpoint.name === 'Experience' && <ul>{(option === 'current' ? experience.slice(0, 1) : experience).map(({ company, title, dates }) => <li key={`${company}-${title}`}><strong>{company}</strong><br />{title} · {dates}</li>)}</ul>}
          {endpoint.name === 'Projects' && <ul>{(option === 'archive' ? earlierProjects : recentProjects).slice(0, 3).map((project) => <li key={project.title}><GoalLink variantId={95} goal="project" label={project.title} href={project.href}>{project.title} ↗</GoalLink></li>)}</ul>}
          {endpoint.name === 'Skills' && <ul>{(option === 'all' ? skills : skills.filter(({ group }) => group === option)).map(({ group, tags }) => <li key={group}><strong>{group}</strong><br />{tags.join(' · ')}</li>)}</ul>}
          {endpoint.name === 'Contact' && <p><GoalLink variantId={95} goal="contact" label={link.label} href={link.href}>{link.label} ↗</GoalLink></p>}
        </section>
      </div>
    </main>
  );
}
