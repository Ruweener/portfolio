import { useState } from 'react';
import SectionHeading from './SectionHeading.jsx';
import { GitHubIcon, LinkedInIcon } from './Icons.jsx';
import { profile } from '../data/profile.js';

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID;

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // No Formspree form configured: fall back to the visitor's mail client.
    if (!FORMSPREE_ID) {
      const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`);
      const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')} (${data.get('email')})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="section">
      <SectionHeading path="contact" title="say hi" />

      <div className="grid gap-6 md:grid-cols-[2fr_3fr]">
        <div className="space-y-6">
          <p className="leading-relaxed text-fg-soft">
            I'm looking for internships and co-op terms. If you have one, a project idea, or a question about something
            I built, send me a message.
          </p>
          <div className="space-y-3 font-mono text-sm">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-3 break-all hover:text-accent">
              <span className="w-4 shrink-0 text-center text-accent">@</span> {profile.email}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-accent">
              <LinkedInIcon className="h-4 w-4 shrink-0 text-accent" /> ruween-mudiyanselage
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-accent">
              <GitHubIcon className="h-4 w-4 shrink-0 text-accent" /> Ruweener
            </a>
          </div>
        </div>

        <div>
          <form onSubmit={handleSubmit} className="card space-y-4 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1 block font-mono text-xs text-muted">name</span>
                <input name="name" required autoComplete="name" className="input" placeholder="Jane Doe" />
              </label>
              <label className="block">
                <span className="mb-1 block font-mono text-xs text-muted">email</span>
                <input name="email" type="email" required autoComplete="email" className="input" placeholder="jane@example.com" />
              </label>
            </div>
            <label className="block">
              <span className="mb-1 block font-mono text-xs text-muted">message</span>
              <textarea name="message" required rows={5} className="input resize-y" placeholder="Hi Ruween, ..." />
            </label>

            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:cursor-wait">
                {status === 'sending' ? 'sending...' : 'send ->'}
              </button>
              <p role="status" className="font-mono text-xs">
                {status === 'sent' && <span className="text-accent">✓ Message sent. I'll get back to you soon.</span>}
                {status === 'error' && <span className="text-[#f85149]">✗ Something went wrong. Please email me directly.</span>}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
