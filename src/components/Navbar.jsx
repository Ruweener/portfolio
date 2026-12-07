import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle.jsx';
import { profile } from '../data/profile.js';

const links = ['about', 'projects', 'experience', 'skills', 'contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-bg transition-colors ${
        scrolled || open ? 'border-border' : 'border-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="font-mono text-sm font-bold">
          <span className="text-accent">~/</span>
          {profile.handle}
          <span className="animate-blink text-accent">_</span>
        </a>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a key={l} href={`#${l}`} className="font-mono text-sm text-muted transition hover:text-accent">
              <span className="text-accent">\</span>
              {l}
            </a>
          ))}
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="rounded-md border border-border px-2 py-1 font-mono text-xs text-muted"
          >
            {open ? 'close' : 'menu'}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border px-4 pb-4 md:hidden">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l}`}
              onClick={() => setOpen(false)}
              className="block py-2 font-mono text-sm text-muted hover:text-accent"
            >
              <span className="text-accent">&gt;</span> {l}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
