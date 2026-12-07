import SectionHeading from './SectionHeading.jsx';
import ProjectCard from './ProjectCard.jsx';
import { GitHubIcon } from './Icons.jsx';
import { profile, projects, moreRepos } from '../data/profile.js';

export default function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="section">
      <SectionHeading path="projects" title="things I've built" />

      <ProjectCard project={featured} featured />
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>

      {/* <h3 className="mb-6 mt-12 font-mono text-lg font-bold">
        <span className="text-muted">// </span>smaller stuff on github
      </h3>
      <div className="grid gap-6 sm:grid-cols-2">
        {moreRepos.map((r) => (
          <a
            key={r.name}
            href={r.url}
            target="_blank"
            rel="noreferrer"
            className="card card-hover group flex items-start justify-between gap-4 p-4"
          >
            <div className="min-w-0">
              <p className="truncate font-mono text-sm font-bold group-hover:text-accent">{r.name}</p>
              <p className="mt-1 text-sm text-fg-soft">{r.description}</p>
              <p className="mt-2 font-mono text-xs text-link">{r.lang}</p>
            </div>
            <span className="shrink-0 font-mono text-muted group-hover:text-accent">↗</span>
          </a>
        ))}
      </div> */}
      {/*currently not needed*/}
      <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost mt-6">
        <GitHubIcon /> all repositories
      </a>
    </section>
  );
}
