import { ArrowUp } from 'lucide-react';
import { profile } from '@/data/profile';
import { socialLinks } from '@/data/social';
import { Github, Linkedin, Instagram, Youtube, Mail } from 'lucide-react';

const socialIcons: Record<string, React.ComponentType<{ size?: number | string; className?: string }>> = {
  Github, Linkedin, Instagram, Youtube, Mail,
};

const navIds = ['home', 'about', 'skills', 'projects', 'journey', 'github', 'contact'];

export default function Footer() {
  const year = new Date().getFullYear();
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const socials = socialLinks.filter((s) => s.url);

  return (
    <>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 left-6 z-40 p-3 rounded-xl bg-[#0a0f1c]/90 backdrop-blur-lg border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/40 shadow-xl transition-all hover:-translate-y-1"
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </button>

      <footer className="border-t border-slate-800/60 bg-[#04060c]">
        <div className="container-main py-14">
          <div className="grid md:grid-cols-3 gap-10">
            <div>
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center font-bold text-[#05070d] text-sm">
                  {profile.initials}
                </span>
                <div>
                  <p className="font-semibold">{profile.name}</p>
                  <p className="text-xs text-slate-500">{profile.title}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-400 italic">{profile.tagline}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">Quick Links</h3>
              <ul className="grid grid-cols-2 gap-2 text-sm">
                {navIds.map((id) => (
                  <li key={id}>
                    <button onClick={() => go(id)} className="text-slate-400 hover:text-cyan-400 capitalize transition-colors">
                      {id === 'journey' ? 'Journey' : id}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">Connect</h3>
              <div className="flex gap-3">
                {socials.map((s) => {
                  const Icon = socialIcons[s.icon];
                  return (
                    <a
                      key={s.id}
                      href={s.url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="w-10 h-10 rounded-xl border border-slate-800 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/40 hover:-translate-y-0.5 transition-all"
                    >
                      {Icon && <Icon size={17} />}
                    </a>
                  );
                })}
              </div>
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-xs text-slate-500 hover:text-cyan-400 font-mono"
                >
                  github.com/saajidriyaz1824-max
                </a>
              )}
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>© {year} {profile.name}. All rights reserved.</p>
            <p className="italic">{profile.footerStatement}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
