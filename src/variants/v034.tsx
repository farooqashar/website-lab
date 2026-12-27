import { useEffect, useRef, useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { experience, profile, recentProjects } from '../data/profile';
import { lineage, type Edge } from './data-systems';
import './v034.css';

const id = 34;

interface Node {
  key: string;
  layer: 0 | 1 | 2;
  label: string;
  detail: string;
  href?: string;
}

const skillNodes = ['Python', 'React', 'Next.js', 'Node.js', 'Django', 'NLP / deep learning', 'RAG', 'MCP servers', 'AWS', 'Cloudflare', 'Docker', 'Kubernetes', 'Terraform', 'LiteLLM', 'Vercel', 'GitHub Actions', 'Regression testing'];

const roles = [
  { key: 'santai', company: 'SantAI', uses: ['RAG', 'MCP servers', 'AWS', 'Cloudflare', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'LiteLLM'] },
  { key: 'dispel', company: 'Dispel', uses: ['Regression testing'] },
  { key: 'uliza', company: 'Uliza', uses: ['Python', 'NLP / deep learning'] },
  { key: 'flowcode', company: 'Flowcode', uses: ['React', 'Next.js'] },
  { key: 'memorang', company: 'Memorang', uses: ['React', 'Next.js'] },
  { key: 'dhlab', company: 'MIT Digital Humanities Lab', uses: ['React', 'Django'] },
  { key: 'elphi', company: 'elphi', uses: ['React', 'Node.js'] },
];

const systems = [
  { key: 'rag', role: 'santai', label: 'Agent RAG pipelines', detail: 'Chunks, embeds and searches user files for custom LLM agents.' },
  { key: 'mcpdir', role: 'santai', label: 'MCP Directory', detail: 'Lists 560+ MCP servers, with community forums, automated deployments and live scripting.' },
  { key: 'gateway', role: 'santai', label: 'Cloud + model gateway', detail: 'AWS and Cloudflare infrastructure with a LiteLLM gateway routing agent traffic across providers.' },
  { key: 'remote', role: 'dispel', label: 'Remote access platform', detail: 'Job queue logic for tens of thousands of updates; 95+ tickets closed.' },
  { key: 'lang', role: 'uliza', label: 'Language detection models', detail: '24 LSTM and CNN models for African languages; best test accuracy 99.7%.' },
  { key: 'print', role: 'flowcode', label: 'Print-store finder', detail: 'Shows the nearest print stores during Flowcode QR checkout.' },
  { key: 'cms', role: 'memorang', label: 'Admin CMS + plans', detail: 'Content management system and a display of plans and bundles.' },
  { key: 'mortgage', role: 'elphi', label: 'Mortgage application UI', detail: 'Drag-and-drop questions, category filters and an application form connected to Cloud Firestore.' },
  { key: 'gender', role: 'dhlab', label: 'Text analysis apps', detail: 'Gender analysis pipeline and a text sonification web app.' },
];

// Side-project tags that name one of the skill nodes.
const tagSkills: Record<string, string> = { Python: 'Python', 'Node.js': 'Node.js', Docker: 'Docker', FastMCP: 'MCP servers', React: 'React', Vercel: 'Vercel', 'Cloudflare Workers': 'Cloudflare', 'Cloudflare D1': 'Cloudflare', 'GitHub Actions': 'GitHub Actions' };

const nodes: readonly Node[] = [
  ...skillNodes.map((label): Node => ({ key: label, layer: 0, label, detail: 'A skill. The highlighted path shows where it was put to work.' })),
  ...roles.map(({ key, company }): Node => {
    const job = experience.find((item) => item.company === company)!;
    return { key, layer: 1, label: company, detail: `${job.title} · ${job.dates}` };
  }),
  { key: 'side', layer: 1, label: 'Side projects', detail: 'Things built outside of work, connected straight to the skills their tags name.' },
  ...systems.map(({ key, label, detail }): Node => ({ key, layer: 2, label, detail })),
  ...recentProjects.map((project): Node => ({ key: project.id, layer: 2, label: project.title, detail: project.description, href: project.href })),
];

const edges: readonly Edge[] = [
  ...roles.flatMap(({ key, uses }) => uses.map((skill): Edge => [skill, key])),
  ...systems.map(({ key, role }): Edge => [role, key]),
  ...recentProjects.flatMap((project) => [
    ['side', project.id] as Edge,
    ...[...new Set(project.tags.flatMap((tag) => tagSkills[tag] ?? []))].map((skill): Edge => [skill, project.id]),
  ]),
];

const NODE_W = 190;
const NODE_H = 34;
const columns = [0, 380, 760];
const WIDTH = columns[2] + NODE_W;
const HEIGHT = Math.max(...[0, 1, 2].map((layer) => nodes.filter((node) => node.layer === layer).length)) * 46;
const positions = new Map(nodes.map((node) => {
  const peers = nodes.filter((item) => item.layer === node.layer);
  const gap = HEIGHT / peers.length;
  return [node.key, { x: columns[node.layer], y: gap * peers.indexOf(node) + (gap - NODE_H) / 2 }];
}));

export default function ArchitectureDag() {
  const [selected, setSelected] = useState<string | null>('santai');
  const active = selected ? lineage(edges, selected) : null;
  const node = nodes.find((item) => item.key === selected);
  const connected = nodes.filter((item) => item.key !== selected && active?.has(item.key));
  const viewport = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const item = selected ? positions.get(selected) : undefined;
    const graph = viewport.current;
    if (item && graph?.clientWidth && graph.scrollWidth > graph.clientWidth) {
      graph.scrollLeft = item.x - (graph.clientWidth - NODE_W) / 2;
    }
  }, [selected]);

  return (
    <main className="v34">
      <header className="v34-head">
        <div>
          <p>architecture.dag · {nodes.length} nodes · {edges.length} edges</p>
          <h1>{profile.name}</h1>
          <p>{profile.subtitle}. Click any node to trace its dependencies.</p>
        </div>
        <nav aria-label="Primary links">
          <GoalLink variantId={id} goal="resume" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          {profile.contactLinks.slice(0, 3).map(({ label, href }) => <GoalLink key={label} variantId={id} goal="contact" label={label} href={href}>{label}</GoalLink>)}
        </nav>
      </header>

      <div className="v34-inspector" aria-live="polite">
        {node ? (
          <>
            <span className={`v34-tag v34-layer${node.layer}`}>{['skill', 'role', 'system'][node.layer]}</span>
            <strong>{node.label}</strong>
            <p>{node.detail}</p>
            {node.href && <GoalLink variantId={id} goal="project" label={node.label} href={node.href}>Open deployment ↗</GoalLink>}
            <button type="button" onClick={() => setSelected(null)}>Clear trace</button>
            <small>Connected: {connected.map((item) => item.label).join(' · ')}</small>
          </>
        ) : <p>No trace active. Pick a node in the graph.</p>}
      </div>

      <div className="v34-navigator">
        <p>↔ Swipe to pan from skills to roles to systems.</p>
        <label>Find a node <select value={selected ?? ''} onChange={(event) => setSelected(event.target.value || null)}>
          <option value="">Choose a node</option>
          {['Skills', 'Roles', 'Systems'].map((label, layer) => (
            <optgroup key={label} label={label}>
              {nodes.filter((item) => item.layer === layer).map((item) => <option key={item.key} value={item.key}>{item.label}</option>)}
            </optgroup>
          ))}
        </select></label>
      </div>
      <div className="v34-scroll" ref={viewport} role="region" aria-label="Dependency graph" tabIndex={0}>
        <div className="v34-columns" style={{ width: WIDTH }}>
          {['Layer 0 · Skills', 'Layer 1 · Roles', 'Layer 2 · Systems shipped'].map((title, index) => <h2 key={title} style={{ left: columns[index] }}>{title}</h2>)}
        </div>
        <div className="v34-canvas" style={{ width: WIDTH, height: HEIGHT }}>
          <svg width={WIDTH} height={HEIGHT} aria-hidden="true">
            {edges.map(([from, to]) => {
              const a = positions.get(from)!;
              const b = positions.get(to)!;
              const x1 = a.x + NODE_W;
              const y1 = a.y + NODE_H / 2;
              const x2 = b.x;
              const y2 = b.y + NODE_H / 2;
              const bend = (x2 - x1) / 2;
              const hot = active?.has(from) && active.has(to);
              return <path key={`${from}>${to}`} className={hot ? 'v34-hot' : active ? 'v34-cold' : ''} d={`M${x1} ${y1}C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}`} />;
            })}
          </svg>
          {nodes.map((item) => (
            <button
              type="button"
              key={item.key}
              className={`v34-node v34-layer${item.layer}`}
              data-dim={active !== null && !active.has(item.key)}
              aria-pressed={selected === item.key}
              style={{ left: positions.get(item.key)!.x, top: positions.get(item.key)!.y, width: NODE_W, height: NODE_H }}
              onClick={() => setSelected(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <section className="v34-manifest" aria-labelledby="v34-manifest">
        <h2 id="v34-manifest">Deployment manifest</h2>
        <ul>{recentProjects.map(({ title, href, linkLabel }) => <li key={title}><GoalLink variantId={id} goal="project" label={title} href={href}>{title}</GoalLink><span>{linkLabel === 'Live' ? '● live' : '○ source'}</span></li>)}</ul>
      </section>
    </main>
  );
}
