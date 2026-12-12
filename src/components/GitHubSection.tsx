import { Github, FolderGit2, Star, ExternalLink, RefreshCw } from 'lucide-react';
import { profile } from '@/data/profile';

// TODO: replace with real repository entries as they are published
const repositories: { name: string; description: string; language: string; url: string | null }[] = [
  { name: 'nutriscan-ai', description: 'Smart food scanner and nutrition analyzer', language: 'Python', url: null },
  { name: 'hemascan', description: 'AI-assisted blood-cell analysis dashboard concept', language: 'Python', url: null },
  { name: 'bytecode-vm', description: 'Stack-based bytecode virtual machine in C', language: 'C', url: null },
  { name: 'maze-solver', description: 'Pathfinding visualizer for search algorithms', language: 'JavaScript', url: null },
];

export default function GitHubSection() {
  return (
    <section id="github" className="section">
      <div className="container-main">
        <span className="section-tag">GitHub</span>
        <h2 className="section-title">Where the code lives</h2>
        <p className="section-subtitle">
          My public work and experiments. Repository cards below are manually maintained — live
          contribution graphs appear once real push activity exists.
        </p>

        <div className="mt-10 grid lg:grid-cols-3 gap-6">
          <div className="card p-8 flex flex-col items-center justify-center text-center">
            <span className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400/15 to-blue-600/15 border border-cyan-400/25 flex items-center justify-center mb-4">
              <Github size={30} className="text-cyan-400" />
            </span>
            <h3 className="font-semibold text-lg">saajidriyaz1824-max</h3>
            <p className="text-sm text-slate-400 mt-1.5 mb-5">
              Follow along as projects get published and open-source contributions begin.
            </p>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary text-sm"
            >
              Visit GitHub Profile <ExternalLink size={15} />
            </a>
          </div>

          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {repositories.map((r) => (
              <div key={r.name} className="card p-5 flex flex-col">
                <div className="flex items-center gap-2">
                  <FolderGit2 size={16} className="text-cyan-400" />
                  <h3 className="font-medium text-sm">{r.name}</h3>
                </div>
                <p className="text-xs text-slate-400 mt-2 flex-1 leading-relaxed">{r.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Star size={12} /> {r.language}
                  </span>
                  {r.url ? (
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1 text-xs"
                    >
                      View <ExternalLink size={11} />
                    </a>
                  ) : (
                    <span className="text-xs text-slate-600 inline-flex items-center gap-1">
                      <RefreshCw size={11} /> Link pending
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
