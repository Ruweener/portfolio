import SectionHeading from './SectionHeading.jsx';
import { experience } from '../data/profile.js';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading path="experience" title="experience" />

      <ol className="relative ml-2 border-l border-border">
        {experience.map((e) => (
          <li key={e.title} className="relative mb-10 pl-6 last:mb-0">
            <span className="absolute -left-[8px] top-6 h-3.5 w-3.5 rounded-full border-2 border-accent bg-bg" />
            <div className="card p-6">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-mono text-lg font-bold">{e.title}</h3>
                <span className="font-mono text-xs text-accent">{e.date}</span>
              </div>
              <p className="font-mono text-xs text-muted">{e.org}</p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-fg-soft">
                {e.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span className="font-mono text-accent">▹</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
