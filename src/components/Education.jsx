import SectionHeading from './SectionHeading.jsx';
import { education } from '../data/profile.js';

export default function Education() {
  return (
    <section id="education" className="section">
      <SectionHeading path="education" title="education" />
      <div className="grid gap-6 md:grid-cols-2">
        {education.map((e) => (
          <div key={e.school} className="card h-full p-6">
            <h3 className="font-mono font-bold">{e.school}</h3>
            <p className="mt-1 text-sm">{e.degree}</p>
            <p className="mt-2 font-mono text-xs text-muted">
              {e.date} · {e.location}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
