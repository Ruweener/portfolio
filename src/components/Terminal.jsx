import { useRef, useState } from 'react';
import { useTheme } from '../hooks/useTheme.js';
import { profile } from '../data/profile.js';

const SECTIONS = ['about', 'projects', 'experience', 'skills', 'education', 'contact'];
const COMMANDS = {
  help: 'show this list',
  ls: 'list the sections of this page',
  'cd <section>': 'jump to a section (cd ~ goes back up)',
  whoami: 'who is this',
  github: 'open my GitHub',
  linkedin: 'open my LinkedIn',
  email: 'write me an email',
  theme: 'switch light / dark',
  clear: 'clear the screen',
};
const COMPLETIONS = [...Object.keys(COMMANDS).map((c) => c.split(' ')[0]), ...SECTIONS];
const MAX_ENTRIES = 6;

function scrollToSection(id) {
  const el = id === 'top' ? document.getElementById('top') : document.getElementById(id);
  el?.scrollIntoView();
}

// Normalises "./projects/", "~/projects" etc. down to "projects".
function cleanPath(arg) {
  return arg.replace(/^(\.\/|~\/)/, '').replace(/\/$/, '');
}

export default function Terminal() {
  const { theme, toggle } = useTheme();
  const [entries, setEntries] = useState([]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [histIndex, setHistIndex] = useState(-1);
  const inputRef = useRef(null);
  // Buttons rendered into past output call the latest run(), not a stale closure.
  const runRef = useRef(null);

  function Cmd({ children, run: cmd = children }) {
    return (
      <button type="button" onClick={() => runRef.current(cmd)} className="text-left text-accent underline-offset-4 hover:underline">
        {children}
      </button>
    );
  }

  function goTo(section) {
    scrollToSection(section);
    return <span className="text-muted">-&gt; ~/{section}</span>;
  }

  function execute(raw) {
    const [name = '', ...args] = raw.trim().split(/\s+/);
    const cmd = name.toLowerCase();

    if (cmd === '') return null;
    if (cmd === 'help') {
      return (
        <div className="grid grid-cols-[auto_1fr] gap-x-4">
          {Object.entries(COMMANDS).map(([c, desc]) => (
            <div key={c} className="contents">
              <Cmd run={c.startsWith('cd') ? 'cd projects' : c}>{c}</Cmd>
              <span className="text-muted">{desc}</span>
            </div>
          ))}
        </div>
      );
    }
    if (cmd === 'ls') {
      return (
        <div className="flex flex-wrap gap-x-4">
          {SECTIONS.map((s) => (
            <Cmd key={s} run={`cd ${s}`}>
              {s}/
            </Cmd>
          ))}
        </div>
      );
    }
    if (cmd === 'cd') {
      const target = cleanPath(args[0] ?? '~');
      if (['', '~', '..', '/'].includes(target)) {
        scrollToSection('top');
        return null;
      }
      if (SECTIONS.includes(target)) return goTo(target);
      return <span>cd: no such section: {args[0]}</span>;
    }
    if (SECTIONS.includes(cleanPath(cmd))) return goTo(cleanPath(cmd));
    if (cmd === 'whoami') {
      return (
        <span>
          {profile.name}. {profile.tagline}
        </span>
      );
    }
    if (cmd === 'github' || cmd === 'linkedin') {
      window.open(profile[cmd], '_blank', 'noopener');
      return <span className="text-muted">opening {profile[cmd]}</span>;
    }
    if (cmd === 'email' || cmd === 'mail') {
      window.location.href = `mailto:${profile.email}`;
      return <span className="text-muted">opening your mail app ({profile.email})</span>;
    }
    if (cmd === 'theme') {
      toggle();
      return <span className="text-muted">switched to {theme === 'dark' ? 'light' : 'dark'}</span>;
    }
    if (cmd === 'sudo') return <span>nice try.</span>;
    return (
      <span>
        command not found: {name}. try <Cmd>help</Cmd>
      </span>
    );
  }

  function run(raw) {
    if (raw.trim().toLowerCase() === 'clear') {
      setEntries([]);
    } else {
      const output = execute(raw);
      setEntries((prev) => [...prev, { id: Date.now() + Math.random(), cmd: raw, output }].slice(-MAX_ENTRIES));
    }
    if (raw.trim()) setHistory((h) => [...h, raw]);
    setHistIndex(-1);
    setInput('');
  }

  runRef.current = run;

  function complete() {
    const parts = input.split(' ');
    const isCd = parts[0] === 'cd' && parts.length === 2;
    if (parts.length > 1 && !isCd) return;
    const partial = isCd ? parts[1] : parts[0];
    const pool = isCd ? SECTIONS : COMPLETIONS;
    const matches = pool.filter((c) => c.startsWith(partial.toLowerCase()));
    if (matches.length === 1) setInput(isCd ? `cd ${matches[0]}` : matches[0]);
  }

  function onKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      run(input);
    } else if (e.key === 'Tab' && input) {
      e.preventDefault();
      complete();
    } else if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      const i = histIndex === -1 ? history.length - 1 : Math.max(0, histIndex - 1);
      setHistIndex(i);
      setInput(history[i]);
    } else if (e.key === 'ArrowDown' && histIndex !== -1) {
      e.preventDefault();
      const i = histIndex + 1;
      setHistIndex(i >= history.length ? -1 : i);
      setInput(i >= history.length ? '' : history[i]);
    } else if (e.key === 'Escape') {
      inputRef.current?.blur();
    }
  }

  const prompt = (
    <span className="shrink-0">
      <span className="text-accent">{profile.handle}@portfolio</span>
      <span className="text-muted">:</span>
      <span className="text-link">~</span>
      <span className="text-muted">$ </span>
    </span>
  );

  return (
    <div className="font-mono text-sm" onClick={(e) => e.target === e.currentTarget && inputRef.current?.focus()}>
      <div aria-live="polite" className="space-y-2">
        {entries.map((entry) => (
          <div key={entry.id}>
            <p className="break-all">
              {prompt}
              {entry.cmd}
            </p>
            {entry.output && <div className="mt-1 text-fg-soft">{entry.output}</div>}
          </div>
        ))}
      </div>

      <label className="mt-2 flex items-center">
        {prompt}
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Terminal: type a command and press Enter"
          placeholder="type 'help' and press enter"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className="ml-1 min-w-0 flex-1 bg-transparent text-fg caret-accent outline-none placeholder:text-muted focus-visible:outline-none"
        />
      </label>

      <p className="mt-3 text-xs text-muted">
        try: <Cmd>help</Cmd> · <Cmd>ls</Cmd> · <Cmd>cd projects</Cmd> 
      </p>
    </div>
  );
}
