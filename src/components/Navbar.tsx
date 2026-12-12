import { useEffect, useState } from 'react';
import { Menu, X, Moon, Sun, Download } from 'lucide-react';
import { profile } from '@/data/profile';

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = links.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
      let current = 'home';
      for (const s of sections) {
        if (window.scrollY >= s.offsetTop - 120) current = s.id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.classList.toggle('light-theme', next === 'light');
  };

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#05070d]/85 backdrop-blur-xl border-b border-slate-800/60' : 'bg-transparent'
      }`}
      style={{ height: 'var(--nav-height)' }}
    >
      <nav className="container-main flex items-center justify-between h-full" aria-label="Main navigation">
        <button onClick={() => go('home')} className="flex items-center gap-3" aria-label="Go to home">
          <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center font-bold text-[#05070d] text-sm">
            {profile.initials}
          </span>
          <span className="hidden sm:block font-semibold tracking-wide">{profile.name}</span>
        </button>

        <ul className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => go(l.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active === l.id ? 'text-cyan-400 bg-cyan-400/10' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/40 transition-colors"
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {profile.resumeUrl ? (
            <a
              href={profile.resumeUrl}
              download
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-600 text-[#05070d] text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Download size={16} /> Resume
            </a>
          ) : (
            <span
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 text-slate-500 text-sm cursor-not-allowed"
              title="Resume coming soon"
            >
              <Download size={16} /> Resume
            </span>
          )}

          <button
            className="lg:hidden p-2 text-slate-300"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <div
        className={`lg:hidden fixed top-[var(--nav-height)] left-0 right-0 bg-[#05070d]/95 backdrop-blur-xl border-b border-slate-800/60 transition-all duration-300 overflow-hidden ${
          open ? 'max-h-[480px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="container-main py-4 flex flex-col gap-1">
          {links.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => go(l.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  active === l.id ? 'text-cyan-400 bg-cyan-400/10' : 'text-slate-300 hover:bg-slate-800/50'
                }`}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
