import SectionHeading from './SectionHeading.jsx';
import { profile } from '../data/profile.js';

const facts = [
  ['location', 'St. Catharines, ON'],
  ['studying', 'BSc Computer Science, Brock'],
  ['interests', 'full-stack, dev-ops'],
  ['open to', 'internships & co-ops'],
];

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHeading path="about" title="about me" />
      <div className="grid gap-6 md:grid-cols-[3fr_2fr]">
        <div className="space-y-4 leading-relaxed text-fg-soft">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="flex w-full max-w-xs flex-col gap-6 self-start justify-self-center md:max-w-none">
          <figure className="card overflow-hidden">
            <figcaption className="border-b border-border px-4 py-2 font-mono text-xs text-muted">~/about/me.jpg</figcaption>
            <picture>
              <source srcSet={profile.photo.src} type="image/webp" />
              <img
                src={profile.photo.fallback}
                alt={profile.photo.alt}
                width={640}
                height={800}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
            </picture>
          </figure>
          <dl className="card p-6 font-mono text-sm leading-7">
            {facts.map(([key, value]) => (
              <div key={key}>
                <dt className="inline text-muted">{key}:</dt> <dd className="inline">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
