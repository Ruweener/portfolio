import Terminal from './Terminal.jsx';
import { GitHubIcon, LinkedInIcon } from './Icons.jsx';
import { profile } from '../data/profile.js';

export default function Hero() {
  return (
    <section id="top" className="mx-auto flex min-h-screen max-w-5xl items-center px-4 pb-20 pt-24 sm:px-6">
      <div className="card w-full overflow-hidden shadow-2xl shadow-black/20">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
          <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
          <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
          <span className="ml-3 truncate font-mono text-xs text-muted">{profile.handle}@portfolio: ~</span>
        </div>

        <div className="p-6 sm:p-10">
          <p className="font-mono text-sm">
            <span className="text-accent">{profile.handle}@portfolio</span>
            <span className="text-muted">:</span>
            <span className="text-link">~</span>
            <span className="text-muted">$ </span>
            whoami
          </p>

          <h1 className="mt-6 font-mono text-3xl font-bold leading-tight sm:text-5xl">{profile.name}</h1>
          <p className="mt-3 font-mono text-base text-accent sm:text-lg">{profile.role}</p>
          <p className="mt-1 text-fg-soft sm:text-lg">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              [↓] projects
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost">
              <GitHubIcon /> github
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
              <LinkedInIcon /> linkedin
            </a>
          </div>

          <div className="mt-10 border-t border-dashed border-border pt-6">
            <Terminal />
          </div>
        </div>
      </div>
    </section>
  );
}
