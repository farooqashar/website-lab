import { useEffect, useRef, useState } from 'react';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, profile, recentProjects, type Project } from '../data/profile';
import { neighbors, type Edge } from './data-systems';
import './v039.css';

const id = 39;
const projects: readonly Project[] = [...recentProjects, ...earlierProjects];
const projectByTitle = new Map(projects.map((project) => [project.title, project]));
const technologies = [...new Set(projects.flatMap(({ tags }) => tags))].sort((a, b) => a.localeCompare(b));
const edges: readonly Edge[] = projects.flatMap(({ title, tags }) => tags.map((tag): Edge => [title, tag]));
const degree = (key: string) => neighbors(edges, key).length;
const popular = [...technologies].sort((a, b) => degree(b) - degree(a)).slice(0, 8);

const CX = 400;
const CY = 300;

/** Places items evenly on an ellipse, starting at twelve o'clock. */
function ring<T>(items: readonly T[], rx: number, ry: number, offset = 0) {
  return items.map((item, index) => {
    const angle = ((index + offset) / items.length) * Math.PI * 2 - Math.PI / 2;
    return { item, x: CX + rx * Math.cos(angle), y: CY + ry * Math.sin(angle) };
  });
}

export default function KnowledgeGraph() {
  const [trail, setTrail] = useState(['Claude']);
  const center = trail[trail.length - 1];
  const project = projectByTitle.get(center);
  const linked = neighbors(edges, center);
  const second = [...new Set(linked.flatMap((key) => neighbors(edges, key)))].filter((key) => key !== center && !linked.includes(key)).slice(0, 18);
  const inner = ring(linked, linked.length > 8 ? 230 : 190, linked.length > 8 ? 195 : 165);
  const outer = ring(second, 340, 265, 0.5);

  const canvas = useRef<HTMLDivElement>(null);
  const refocus = useRef(false);
  useEffect(() => {
    if (refocus.current) canvas.current?.querySelector<SVGGElement>('.v39-center')?.focus({ preventScroll: true });
    refocus.current = false;
  }, [center]);

  function visit(key: string) {
    setTrail((old) => old[old.length - 1] === key ? old : [...old.slice(-5), key]);
  }

  function node(key: string, x: number, y: number, size: 'center' | 'near' | 'far') {
    const radius = { center: 46, near: 16, far: 6 }[size];
    return (
      <g key={key} className={`v39-node v39-${size} ${projectByTitle.has(key) ? 'v39-project' : 'v39-tech'}`} style={{ transform: `translate(${x}px, ${y}px)` }}
        role="button" tabIndex={0} aria-label={`Explore ${key}`} onClick={() => visit(key)}
        onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); refocus.current = key !== center; visit(key); } }}>
        <circle className="v39-hit" r={Math.max(radius, 27)} />
        <circle className="v39-dot" r={radius} />
        <text data-edge={x < 150 ? 'left' : x > 650 ? 'right' : undefined} y={size === 'center' ? radius + 20 : size === 'near' ? radius + 15 : radius + 12}>{key}</text>
      </g>
    );
  }

  return (
    <main className="v39">
      <header className="v39-head">
        <div>
          <h1>{profile.name}</h1>
          <p>{profile.subtitle}</p>
        </div>
        <nav aria-label="Primary links">
          <GoalLink variantId={id} goal="resume" href={profile.resumeUrl}>Résumé ↗</GoalLink>
          {profile.contactLinks.slice(0, 3).map(({ label, href }) => <GoalLink key={label} variantId={id} goal="contact" label={label} href={href}>{label}</GoalLink>)}
        </nav>
      </header>

      <div className="v39-tools">
        <label>
          Jump to a node
          <select value={center} onChange={(event) => visit(event.target.value)}>
            <optgroup label="Technologies">{technologies.map((key) => <option key={key}>{key}</option>)}</optgroup>
            <optgroup label="Projects">{projects.map(({ title }) => <option key={title}>{title}</option>)}</optgroup>
          </select>
        </label>
        <ol aria-label="Path walked">
          {trail.map((key, index) => (
            <li key={index}><button type="button" aria-current={index === trail.length - 1} onClick={() => setTrail(trail.slice(0, index + 1))}>{key}</button></li>
          ))}
        </ol>
      </div>

      <div className="v39-layout">
        <div className="v39-canvas" ref={canvas}>
          <svg viewBox="0 0 800 620" role="group" aria-label={`Network around ${center}`}>
            {outer.flatMap(({ item, x, y }) => inner.filter((near) => neighbors(edges, item).includes(near.item)).map((near) => <line key={`${item}-${near.item}`} className="v39-faint" x1={x} y1={y} x2={near.x} y2={near.y} />))}
            {inner.map(({ item, x, y }) => <line key={item} className="v39-link" x1={CX} y1={CY} x2={x} y2={y} />)}
            {outer.map(({ item, x, y }) => node(item, x, y, 'far'))}
            {inner.map(({ item, x, y }) => node(item, x, y, 'near'))}
            {node(center, CX, CY, 'center')}
          </svg>
          <p><i className="v39-key-project" /> project <i className="v39-key-tech" /> technology · click any node to re-center the web</p>
        </div>

        <aside aria-live="polite">
          <p className="v39-kind">{project ? 'Project' : 'Technology'}</p>
          <h2>{center}</h2>
          {project ? (
            <>
              <p>{project.description}</p>
              <p><GoalLink variantId={id} goal="project" label={project.title} href={project.href}>Visit ({project.linkLabel}) ↗</GoalLink></p>
              <h3>is built with</h3>
            </>
          ) : <h3>is used in {linked.length} {linked.length === 1 ? 'project' : 'projects'}</h3>}
          <ul>
            {linked.map((key) => {
              const item = projectByTitle.get(key);
              return (
                <li key={key}>
                  <button type="button" onClick={() => visit(key)}>{key}</button>
                  {item && <GoalLink variantId={id} goal="project" label={item.title} href={item.href} aria-label={`Open ${item.title}`}>↗</GoalLink>}
                </li>
              );
            })}
          </ul>
          <h3>Busiest hubs</h3>
          <div className="v39-hubs">{popular.map((key) => <button type="button" key={key} onClick={() => visit(key)}>{key} {degree(key)}</button>)}</div>
        </aside>
      </div>
    </main>
  );
}
