import { useEffect, useMemo, useRef, useState } from 'react';
import { Command, Search, Github, FileDown, X } from 'lucide-react';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';

interface Cmd { id: string; label: string; hint: string; action: () => void; }

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 50);
  };

  const commands: Cmd[] = useMemo(() => {
    const nav: Cmd[] = ['home', 'about', 'skills', 'projects', 'journey', 'education', 'certificates', 'github', 'contact'].map(
      (id) => ({ id: `nav-${id}`, label: `Go to ${id}`, hint: 'Navigation', action: () => go(id) })
    );
    const proj: Cmd[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      hint: `Project · ${p.category}`,
      action: () => go('projects'),
    }));
    const extras: Cmd[] = [
      { id: 'resume', label: 'Download Resume', hint: 'File', action: () => { if (profile.resumeUrl) window.open(profile.resumeUrl, '_blank'); setOpen(false); } },
      { id: 'gh', label: 'Open GitHub Profile', hint: 'External', action: () => { window.open(profile.github, '_blank', 'noopener'); setOpen(false); } },
    ];
    return [...nav, ...proj, ...extras];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
  }, [query, commands]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
        setQuery('');
        setSel(0);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 30);
  }, [open]);

  const run = (c: Cmd) => { c.action(); if (c.id.startsWith('nav-') || c.id.startsWith('proj-')) setOpen(false); };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-40 hidden md:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0a0f1c]/90 backdrop-blur-lg border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/40 shadow-xl transition-all text-sm"
          aria-label="Open command palette"
        >
          <Command size={15} />
          <span className="font-mono text-xs">Ctrl K</span>
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4" onClick={() => setOpen(false)}>
          <div
            className="card bg-[#0a0f1c] w-full max-w-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800">
              <Search size={16} className="text-slate-500" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSel(0); }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
                  if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
                  if (e.key === 'Enter' && results[sel]) run(results[sel]);
                }}
                placeholder="Search sections, projects, actions..."
                className="flex-1 bg-transparent text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none"
                aria-label="Command search"
              />
              <button onClick={() => setOpen(false)} className="text-slate-500 hover:text-slate-300" aria-label="Close">
                <X size={16} />
              </button>
            </div>

            <ul className="max-h-80 overflow-y-auto py-2" role="listbox">
              {results.map((c, i) => (
                <li key={c.id} role="option" aria-selected={i === sel}>
                  <button
                    onMouseEnter={() => setSel(i)}
                    onClick={() => run(c)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors ${
                      i === sel ? 'bg-cyan-400/10 text-cyan-300' : 'text-slate-300'
                    }`}
                  >
                    {c.hint === 'External' ? <Github size={14} /> : c.hint === 'File' ? <FileDown size={14} /> : <Command size={14} />}
                    <span className="flex-1">{c.label}</span>
                    <span className="text-[10px] text-slate-500 font-mono">{c.hint}</span>
                  </button>
                </li>
              ))}
              {results.length === 0 && (
                <li className="px-4 py-6 text-sm text-slate-500 text-center">No matching commands.</li>
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
