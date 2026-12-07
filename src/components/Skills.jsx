import SectionHeading from './SectionHeading.jsx';
import { skills } from '../data/profile.js';

// Renders the skills list styled as a syntax-highlighted JS object.
export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading path="skills" title="what I work with" />
      <div className="card overflow-hidden">
        <div className="border-b border-border px-4 py-2 font-mono text-xs text-muted">skills.js</div>
        <div className="p-6 font-mono text-sm leading-7">
          <p>
            <span className="text-[#cf222e] dark:text-[#ff7b72]">const</span>{' '}
            <span className="text-link">skills</span> <span className="text-muted">=</span> {'{'}
          </p>
          {skills.map((s, i) => (
            <div key={s.group} className="flex flex-wrap gap-x-2 pl-6">
              <span>
                {s.group}
                <span className="text-muted">: [</span>
              </span>
              {s.items.map((item, j) => (
                <span key={item} className="text-accent">
                  '{item}'<span className="text-muted">{j < s.items.length - 1 ? ',' : ''}</span>
                </span>
              ))}
              <span className="text-muted">]{i < skills.length - 1 ? ',' : ''}</span>
            </div>
          ))}
          <p>{'};'}</p>
        </div>
      </div>
  </section>
);
}
