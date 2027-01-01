import { GoalLink } from '../components/GoalLink';
import { education, experience, profile, projectById } from '../data/profile';
import './v004.css';

const studies = [projectById('lirr-live'), projectById('reading-shelf'), projectById('ashar-mcp'), projectById('otrace')];
const resumeNumber = studies.length + 1;
const email = profile.contactLinks.find(({ label }) => label === 'Email');

export default function AcademicPaper() {
  const { facts } = profile;

  return (
    <main className="v004-latex">
      <div className="print-frame">
        <input type="checkbox" id="v004-reading-mode" className="reading-mode" />
        <label htmlFor="v004-reading-mode" className="layout-control">Single-column reading view</label>

        <article className="paper">
          <header className="paper-header">
            <div className="running-head"><span>Personal Proceedings</span><span>Vol. 1 · Paper 004</span></div>
            <h1>Applied Software Engineering:<br /> A Career in Systems and Small Tools</h1>
            <p className="author">{profile.name}</p>
            <p>MIT EECS alumnus · {experience[0].company}, New York</p>
            {email && <GoalLink variantId={4} goal="contact" label={email.label} href={email.href}>{email.href.replace('mailto:', '')}</GoalLink>}
          </header>

          <div className="paper-body">
            <section className="abstract" aria-labelledby="v004-abstract">
              <h2 id="v004-abstract">Abstract</h2>
              <p>This paper surveys the work of a software engineer across AI infrastructure, language research, and personal software. It considers experience in both production systems and small, practical projects, from retrieval pipelines to live train departures. The project artifacts and résumé are included as references.</p>
              <p><strong>Keywords:</strong> applied AI, software infrastructure, transit, personal tools.</p>
            </section>

            <section aria-labelledby="v004-intro">
              <h2 id="v004-intro">1. Introduction</h2>
              <p>From {facts.birthplace} and {facts.hometown}, {profile.name} studied computer science at MIT before working on cloud infrastructure and AI agents. This portfolio treats products as responses to concrete needs: getting better answers from documents, finding the right train track, or retrieving an article saved months earlier.</p>
              <div className="equation">
                <dl>
                  <div><dt>Scope</dt><dd>= work + study + side projects</dd></div>
                </dl>
                <span>(1)</span>
              </div>
            </section>

            <section aria-labelledby="v004-methods">
              <h2 id="v004-methods">2. Methodology &amp; Experience</h2>
              <p>Three roles illustrate how the work moved between modeling, infrastructure, and end-user features. The full employment record appears in <a href="#v004-ref-resume">[{resumeNumber}]</a>.</p>
              {experience.slice(0, 3).map(({ company, title, dates, highlights }, index) => (
                <div className="method" key={company}>
                  <h3>2.{index + 1}. {company}</h3>
                  <p className="metadata">{title} · {dates}</p>
                  <p>{highlights[0]}.</p>
                </div>
              ))}
            </section>

            <section aria-labelledby="v004-results">
              <h2 id="v004-results">3. Experimental Results</h2>
              <p>Table 1 lists what each shipped artifact does. These entries describe observable features, not comparative benchmark results.</p>
              <table>
                <caption><strong>Table 1.</strong> Selected project artifacts.</caption>
                <thead><tr><th scope="col">Artifact</th><th scope="col">Delivered capability</th></tr></thead>
                <tbody>
                  {studies.map(({ title, href, description }, index) => (
                    <tr key={title}>
                      <th scope="row"><GoalLink variantId={4} goal="project" label={title} href={href}>{title}</GoalLink> <a href={`#v004-ref-${index + 1}`}>[{index + 1}]</a></th>
                      <td>{description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section aria-labelledby="v004-timeline">
              <h2 id="v004-timeline">4. Biographical Timeline</h2>
              <dl className="timeline">
                <div><dt>{facts.birthday}</dt><dd>Born in {facts.birthplace}.</dd></div>
                <div><dt>2009</dt><dd>Moved to Long Island, New York.</dd></div>
                {education.slice(0, 2).reverse().map(({ degree, dates, school }) => (
                  <div key={degree}><dt>{dates}</dt><dd>{degree} · {school}.</dd></div>
                ))}
              </dl>
              <div className="equation">
                <dl><div><dt>Countries visited</dt><dd>= {facts.countriesTraveled}</dd></div></dl>
                <span>(2)</span>
              </div>
            </section>

            <section className="bibliography" aria-labelledby="v004-references">
              <h2 id="v004-references">References</h2>
              <ol>
                {studies.map(({ title, href }, index) => (
                  <li id={`v004-ref-${index + 1}`} key={title}>
                    <span>[{index + 1}]</span> <span>{profile.name}. <GoalLink variantId={4} goal="project" label={title} href={href}>{title}</GoalLink>.</span>
                  </li>
                ))}
                <li id="v004-ref-resume">
                  <span>[{resumeNumber}]</span> <span>{profile.name}. <GoalLink variantId={4} goal="resume" label="Résumé" href={profile.resumeUrl}>Résumé (PDF)</GoalLink>.</span>
                </li>
              </ol>
            </section>
          </div>

          <footer className="paper-footer"><span>{profile.name} · Personal proceedings</span><span>004</span></footer>
        </article>
      </div>
    </main>
  );
}
