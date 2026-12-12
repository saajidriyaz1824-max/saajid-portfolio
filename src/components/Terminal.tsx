import { useEffect, useRef, useState } from 'react';
import { TerminalSquare } from 'lucide-react';
import { profile, education, dashboard } from '@/data/profile';
import { projects } from '@/data/projects';
import { skillCategories } from '@/data/skills';

interface Line { text: string; color?: string; }

const BANNER = `   ____  _____
  / ___|/ ____|    ${profile.name}
  \\___ \\| (___      Aspiring AI Engineer
   ___) \\___ \\      ${profile.tagline}
  |____/|____/)     Type "help" for commands.`;

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>(BANNER.split('\n').map((t) => ({ text: t, color: 'text-cyan-400/80' })));
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const push = (...ls: (string | Line)[]) =>
    setLines((prev) => [...prev, ...ls.map((l) => (typeof l === 'string' ? { text: l } : l))]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    push({ text: `guest@saajid:~$ ${raw}`, color: 'text-slate-500' });

    switch (cmd) {
      case 'help':
        push(
          'Available commands:',
          '  about      - who I am',
          '  skills     - technical skills overview',
          '  projects   - list of my projects',
          '  education  - academic background',
          '  github     - open my GitHub profile',
          '  contact    - how to reach me',
          '  dashboard  - current learning focus',
          '  clear      - clear the terminal'
        );
        break;
      case 'about':
        push(profile.intro);
        break;
      case 'skills':
        push(...skillCategories.map((c) => `  ${c.label}: ${c.skills.map((s) => s.name).join(', ')}`));
        break;
      case 'projects':
        push(...projects.map((p) => `  ${p.title} [${p.status}] - ${p.subtitle}`));
        break;
      case 'education':
        push(`  ${education.institution}`, `  ${education.degree} — ${education.branch}`, `  Currently: ${education.semester}`);
        break;
      case 'github':
        push({ text: `  Opening ${profile.github} ...`, color: 'text-cyan-400' });
        window.open(profile.github, '_blank', 'noopener');
        break;
      case 'contact':
        push(
          profile.email ? `  Email: ${profile.email}` : '  Email: coming soon',
          `  GitHub: ${profile.github}`
        );
        break;
      case 'dashboard':
        push(
          `  Learning focus : ${dashboard.learningFocus}`,
          `  Current project: ${dashboard.currentProject}`,
          `  Exploring      : ${dashboard.exploring.join(', ')}`
        );
        break;
      case 'clear':
        setLines([]);
        break;
      default:
        push({ text: `Unknown command: "${cmd}". Type "help" for available commands.`, color: 'text-red-400/90' });
    }
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      run(input);
      if (input.trim()) setHistory((h) => [input.trim(), ...h]);
      setInput('');
      setHIdx(-1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length) {
        const ni = Math.min(hIdx + 1, history.length - 1);
        setHIdx(ni);
        setInput(history[ni]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const ni = hIdx - 1;
      if (ni < 0) { setHIdx(-1); setInput(''); } else { setHIdx(ni); setInput(history[ni]); }
    }
  };

  return (
    <section id="terminal" className="section">
      <div className="container-main">
        <span className="section-tag">Developer Terminal</span>
        <h2 className="section-title">Talk to my portfolio</h2>
        <p className="section-subtitle">
          A small interactive terminal with real commands about my work. Click below and type
          "help" to start.
        </p>

        <div
          className="mt-10 card overflow-hidden max-w-3xl mx-auto cursor-text"
          onClick={() => inputRef.current?.focus()}
        >
          <div className="flex items-center gap-2 px-4 py-3 bg-slate-900/80 border-b border-slate-800">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-400/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
            <span className="ml-3 text-xs text-slate-500 flex items-center gap-1.5">
              <TerminalSquare size={13} /> saajid — portfolio shell
            </span>
          </div>
          <div ref={bodyRef} className="h-72 overflow-y-auto p-4 font-mono text-[13px] leading-relaxed bg-[#04060c]">
            {lines.map((l, i) => (
              <pre key={i} className={`whitespace-pre-wrap ${l.color ?? 'text-slate-300'}`}>{l.text}</pre>
            ))}
            <div className="flex items-center gap-2 mt-1">
              <span className="text-emerald-400 shrink-0">guest@saajid:~$</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKey}
                className="flex-1 bg-transparent text-slate-100 focus:outline-none font-mono text-[13px]"
                aria-label="Terminal input"
                spellCheck={false}
                autoComplete="off"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
