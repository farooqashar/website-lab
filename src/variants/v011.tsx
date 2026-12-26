import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { GoalLink } from '../components/GoalLink';
import { earlierProjects, education, experience, lifeHappenings, profile, recentProjects, skills, type Project } from '../data/profile';
import { parseTerminalCommand, TERMINAL_FILES } from '../lib/terminal';
import './v011.css';

const variantId = 11;
const quickCommands = ['help', 'whoami', 'ls', 'cat about.txt', 'projects', 'resume', 'contact', 'clear'];

function ProjectList({ projects }: { projects: readonly Project[] }) {
  return (
    <ul className="ash-shell-list">
      {projects.map(({ title, href, description }) => (
        <li key={title}><GoalLink variantId={variantId} goal="project" label={title} href={href}>{title} ↗</GoalLink> — {description}</li>
      ))}
    </ul>
  );
}

function ResumeLink() {
  return <GoalLink variantId={variantId} goal="resume" href={profile.resumeUrl}>Open Ashar Farooq’s résumé (PDF) ↗</GoalLink>;
}

function fileOutput(file: (typeof TERMINAL_FILES)[number]): ReactNode {
  switch (file) {
    case 'about.txt': return <p>{profile.about}</p>;
    case 'skills.txt': return <ul className="ash-shell-list">{skills.map(({ group, tags }) => <li key={group}>{group}: {tags.join(', ')}</li>)}</ul>;
    case 'experience.txt': return <ul className="ash-shell-list">{experience.map(({ title, company, dates, highlights }) => <li key={company}>{title}, {company} ({dates})<ul className="ash-shell-list">{highlights.map((point) => <li key={point}>{point}</li>)}</ul></li>)}</ul>;
    case 'education.txt': return <ul className="ash-shell-list">{education.map(({ degree, school, dates }) => <li key={degree}>{degree} — {school} ({dates})</li>)}</ul>;
    case 'life.txt': return <ul className="ash-shell-list">{lifeHappenings.map(({ chapter, events }) => <li key={chapter}>{chapter}<ul className="ash-shell-list">{events.map((event) => <li key={event}>{event}</li>)}</ul></li>)}</ul>;
    case 'now.txt': return <ul className="ash-shell-list">{profile.nowUpdate.items.map(({ text }) => <li key={text}>{text}</li>)}</ul>;
    case 'archive.txt': return <ProjectList projects={earlierProjects} />;
    case 'resume.pdf': return <ResumeLink />;
  }
}

function commandOutput(command: ReturnType<typeof parseTerminalCommand>): ReactNode {
  switch (command.kind) {
    case 'help': return <p>Available commands: help · whoami · ls · cat &lt;file&gt; · projects · resume · contact · clear.</p>;
    case 'whoami': return <p>{profile.name} — {profile.subtitle}</p>;
    case 'ls': return <p>{TERMINAL_FILES.join('  ·  ')}</p>;
    case 'file': return fileOutput(command.file);
    case 'projects': return <ProjectList projects={recentProjects} />;
    case 'resume': return <ResumeLink />;
    case 'contact': return <ul className="ash-shell-list">{profile.contactLinks.map(({ label, href }) => <li key={label}><GoalLink variantId={variantId} goal="contact" label={label} href={href}>{label} ↗</GoalLink></li>)}</ul>;
    case 'error': return <p className="ash-shell-error">{command.message}</p>;
    default: return null;
  }
}

export default function InteractiveTerminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<{ text: string; output: ReactNode }[]>([]);
  const transcript = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (transcript.current) transcript.current.scrollTop = transcript.current.scrollHeight;
  }, [history]);

  function run(text: string) {
    const command = parseTerminalCommand(text);
    if (command.kind === 'empty') return;
    if (command.kind === 'clear') setHistory([]);
    else setHistory((old) => [...old, { text, output: commandOutput(command) }]);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    run(input);
    setInput('');
  }

  return (
    <main className="ash-shell">
      <div className="ash-shell-window">
        <header className="ash-shell-header">
          <span className="ash-shell-lights" aria-hidden="true"><i /><i /><i /></span>
          <h1>ashar@portfolio: ~</h1>
          <span>bash</span>
        </header>
        <div className="ash-shell-body">
          <div className="ash-shell-log" ref={transcript} role="log" aria-label="Terminal output" tabIndex={0}>
            <p className="ash-shell-banner">CONNECTED · ASHAR FAROOQ · PORTFOLIO SHELL</p>
            <p>{profile.subtitle}</p>
            <p>Explore the portfolio. Type <code>help</code> or select a command.</p>
            {history.map(({ text, output }, index) => (
              <div className="ash-shell-entry" key={index}>
                <p><span className="ash-shell-prompt">$</span> {text}</p>
                {output}
              </div>
            ))}
          </div>
          <form className="ash-shell-form" onSubmit={submit}>
            <span className="ash-shell-prompt" aria-hidden="true">$</span>
            <input
              aria-label="Terminal command"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type a command…"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
            />
            <button type="submit">Run ↵</button>
          </form>
          <div className="ash-shell-quick" role="group" aria-label="Suggested commands">
            {quickCommands.map((command) => <button type="button" onClick={() => run(command)} key={command}>{command}</button>)}
          </div>
        </div>
      </div>
    </main>
  );
}
