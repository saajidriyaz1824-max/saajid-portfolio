import { useMemo, useState } from 'react';
import { Search, Github, ExternalLink, FolderOpen, X, Tag, CircleDot } from 'lucide-react';
import { projects, projectCategories, type Project } from '@/data/projects';

function StatusBadge({ p }: { p: Project }) {
  const map: Record<Project['status'], string> = {
    Completed: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10',
    Development: 'text-cyan-400 border-cyan-400/30 bg-cyan-400/10',
    Concept: 'text-violet-300 border-violet-400/30 bg-violet-400/10',
    Academic: 'text-amber-400 border-amber-400/30 bg-amber-400/10',
  };
  return (
    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border inline-flex items-center gap-1 ${map[p.status]}`}>
      <CircleDot size={9} /> {p.status}
    </span>
  );
}

function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${p.title} details`}
    >
      <div
        className="card bg-[#0a0f1c] max-w-2xl w-full max-h-[85vh] overflow-y-auto p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="section-tag">{p.category}</span>
            <h3 className="text-2xl font-bold mt-3">{p.title}</h3>
            <p className="text-slate-400 text-sm mt-1">{p.subtitle}</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-slate-100" aria-label="Close details">
            <X size={18} />
          </button>
        </div>

        <div className="mt-6 space-y-6 text-sm">
          <div>
            <h4 className="font-semibold text-cyan-400 mb-1.5">Problem Statement</h4>
            <p className="text-slate-400 leading-relaxed">{p.problemStatement}</p>
          </div>
          <div>
            <h4 className="font-semibold text-cyan-400 mb-1.5">Proposed Solution</h4>
            <p className="text-slate-400 leading-relaxed">{p.solution}</p>
          </div>
          <div>
            <h4 className="font-semibold text-cyan-400 mb-1.5">Key Features</h4>
            <ul className="space-y-1.5 text-slate-400">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2"><span className="text-cyan-400">▹</span>{f}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-cyan-400 mb-1.5">Architecture & Workflow</h4>
            <p className="text-slate-400 leading-relaxed">{p.architecture}</p>
          </div>
          <div>
            <h4 className="font-semibold text-cyan-400 mb-1.5">Algorithms / Implementation</h4>
            <div className="flex flex-wrap gap-2 mt-2">
              {p.algorithms.map((a) => (
                <span key={a} className="chip"><Tag size={11} />{a}</span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-cyan-400 mb-1.5">Challenges Faced</h4>
            <ul className="space-y-1.5 text-slate-400">
              {p.challenges.map((c) => (
                <li key={c} className="flex gap-2"><span className="text-amber-400">▹</span>{c}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-cyan-400 mb-1.5">Future Improvements</h4>
            <ul className="space-y-1.5 text-slate-400">
              {p.futureImprovements.map((f) => (
                <li key={f} className="flex gap-2"><span className="text-emerald-400">▹</span>{f}</li>
              ))}
            </ul>
          </div>
          {p.statusNote && (
            <p className="text-amber-300/90 border border-amber-400/25 bg-amber-400/10 rounded-lg p-3 text-xs">
              {p.statusNote}
            </p>
          )}
          <div className="flex gap-3 pt-2">
            {p.github ? (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary text-sm">
                <Github size={15} /> Source Code
              </a>
            ) : (
              <span className="btn btn-secondary text-sm opacity-50 cursor-not-allowed">Source — coming soon</span>
            )}
            {p.demo ? (
              <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary text-sm">
                <ExternalLink size={15} /> Live Demo
              </a>
            ) : (
              <span className="btn btn-secondary text-sm opacity-50 cursor-not-allowed">Demo — coming soon</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const inCat = cat === 'all' || p.category === cat;
      const inQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return inCat && inQuery;
    });
  }, [cat, query]);

  return (
    <section id="projects" className="section">
      <div className="container-main">
        <span className="section-tag">Featured Projects</span>
        <h2 className="section-title">Things I've built</h2>
        <p className="section-subtitle">
          Real academic and personal projects. Links and screenshots are added as they become
          available — nothing here is fabricated.
        </p>

        <div className="mt-8 flex flex-col md:flex-row gap-4 md:items-center">
          <div className="flex flex-wrap gap-2">
            {projectCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className={`chip transition-colors ${cat === c.id ? 'border-cyan-400/50 text-cyan-400' : 'hover:text-slate-200'}`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="relative md:ml-auto md:w-64">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, tech..."
              aria-label="Search projects"
              className="w-full bg-slate-900/60 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50"
            />
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <article key={p.id} className="card p-6 flex flex-col group">
              <div className="h-32 rounded-lg bg-gradient-to-br from-slate-800/80 to-slate-900 border border-slate-800/60 flex items-center justify-center mb-5 overflow-hidden">
                {p.thumbnail ? (
                  <img src={p.thumbnail} alt={`${p.title} preview`} loading="lazy" className="w-full h-full object-cover" />
                ) : (
                  <FolderOpen size={32} className="text-slate-600 group-hover:text-cyan-400/50 transition-colors" />
                )}
              </div>

              <div className="flex items-center gap-2 mb-2">
                <StatusBadge p={p} />
                <span className="chip text-[10px]">{p.category}</span>
              </div>

              <h3 className="text-lg font-semibold group-hover:text-cyan-400 transition-colors">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed flex-1">{p.description}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.technologies.slice(0, 4).map((t) => (
                  <span key={t} className="chip text-[10px]">{t}</span>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-3 pt-4 border-t border-slate-800/60">
                <button
                  onClick={() => setSelected(p)}
                  className="text-sm font-medium text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1.5"
                >
                  View Project <ExternalLink size={13} />
                </button>
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto text-slate-400 hover:text-cyan-400 transition-colors"
                    aria-label={`${p.title} source code on GitHub`}
                  >
                    <Github size={17} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-12 text-center text-slate-500">No projects match that search.</p>
        )}
      </div>

      {selected && <ProjectModal p={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
