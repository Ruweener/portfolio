import { GitHubIcon } from './Icons.jsx';

// `featured` lays the card out wide, with the description and highlights side by side.
export default function ProjectCard({ project, featured = false }) {
  const { name, subtitle, date, description, highlights, tech, repo, live } = project;
  const slug = name.toLowerCase().replace(/\s+/g, '-');

  return (
    <article className="card card-hover flex h-full flex-col overflow-hidden">
      <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-2 font-mono text-xs text-muted">
        <span className="truncate">~/projects/{slug}</span>
        <div className="flex shrink-0 items-center gap-3">
          {repo && (
            <a href={repo} target="_blank" rel="noreferrer" aria-label={`${name} source code on GitHub`} className="hover:text-accent">
              <GitHubIcon className="h-4 w-4" />
            </a>
          )}
          {live && (
            <a href={live} target="_blank" rel="noreferrer" aria-label={`${name} live site`} className="hover:text-accent">
              live ↗
            </a>
          )}
        </div>
      </div>

      <div className={`flex flex-1 flex-col p-6 ${featured ? 'md:grid md:grid-cols-2 md:gap-8' : ''}`}>
        <div>
          <h3 className={`font-mono font-bold ${featured ? 'text-2xl' : 'text-xl'}`}>{name}</h3>
          <p className="mt-1 font-mono text-xs text-muted">
            {subtitle} · {date}
          </p>
          <p className="mt-4 leading-relaxed text-fg-soft">{description}</p>
        </div>

        <div className={`flex flex-1 flex-col ${featured ? 'md:mt-0' : ''} mt-4`}>
          <ul className="space-y-1.5 text-sm">
            {highlights.map((h) => (
              <li key={h} className="flex gap-2">
                <span className="font-mono text-accent">▹</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            {tech.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>

          {live && (
            <a href={live} target="_blank" rel="noreferrer" className="mt-4 font-mono text-xs text-link hover:underline">
              → live Now!
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
