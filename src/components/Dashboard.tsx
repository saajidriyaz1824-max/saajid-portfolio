import { Activity, FlaskConical, Compass, Newspaper } from 'lucide-react';
import { dashboard } from '@/data/profile';

export default function Dashboard() {
  return (
    <section id="dashboard" className="section">
      <div className="container-main">
        <span className="section-tag">Personal Dashboard</span>
        <h2 className="section-title">What I'm up to right now</h2>
        <p className="section-subtitle">A live snapshot of my current focus, kept up to date manually.</p>

        <div className="mt-10 grid md:grid-cols-2 xl:grid-cols-4 gap-5">
          <div className="card p-6">
            <Activity size={18} className="text-cyan-400 mb-3" />
            <h3 className="text-xs uppercase tracking-wider text-slate-500">Current Learning Focus</h3>
            <p className="mt-2 text-sm text-slate-200 leading-relaxed">{dashboard.learningFocus}</p>
          </div>
          <div className="card p-6">
            <FlaskConical size={18} className="text-cyan-400 mb-3" />
            <h3 className="text-xs uppercase tracking-wider text-slate-500">Current Project</h3>
            <p className="mt-2 text-sm text-slate-200 leading-relaxed">{dashboard.currentProject}</p>
          </div>
          <div className="card p-6">
            <Compass size={18} className="text-cyan-400 mb-3" />
            <h3 className="text-xs uppercase tracking-wider text-slate-500">Exploring</h3>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {dashboard.exploring.map((t) => (
                <span key={t} className="chip text-[10px]">{t}</span>
              ))}
            </div>
          </div>
          <div className="card p-6">
            <Newspaper size={18} className="text-cyan-400 mb-3" />
            <h3 className="text-xs uppercase tracking-wider text-slate-500">Latest Updates</h3>
            <ul className="mt-2.5 space-y-1.5">
              {dashboard.updates.map((u) => (
                <li key={u} className="text-xs text-slate-400 flex gap-2 leading-relaxed">
                  <span className="text-cyan-400 shrink-0">▹</span>{u}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
