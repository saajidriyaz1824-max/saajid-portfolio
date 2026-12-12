import { useState } from 'react';
import {
  Code2, Globe, Cpu, BrainCircuit, Wrench, Terminal, Coffee, Braces, FileCode,
  Layout, Palette, Atom, Network, Boxes, Puzzle, Database, LineChart, ScanEye,
  MessageSquare, Sigma, Table, GitBranch, Github, FlaskConical,
} from 'lucide-react';
import { skillCategories, proficiencyLegend, type Skill } from '@/data/skills';

const iconMap: Record<string, React.ComponentType<{ size?: number | string; className?: string }>> = {
  Code2, Globe, Cpu, BrainCircuit, Wrench, Terminal, Coffee, Braces, FileCode,
  Layout, Palette, Atom, Network, Boxes, Puzzle, Database, LineChart, ScanEye,
  MessageSquare, Sigma, Table, GitBranch, Github, FlaskConical,
};

const levelColors: Record<Skill['level'], string> = {
  Experienced: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10',
  Practicing: 'text-cyan-400 border-cyan-400/30 bg-cyan-400/10',
  Learning: 'text-amber-400 border-amber-400/30 bg-amber-400/10',
};

export default function Skills() {
  const [active, setActive] = useState('all');
  const visible = active === 'all' ? skillCategories : skillCategories.filter((c) => c.id === active);

  return (
    <section id="skills" className="section bg-[#0a0f1c]/50">
      <div className="container-main">
        <span className="section-tag">Technical Skills</span>
        <h2 className="section-title">What I work with</h2>
        <p className="section-subtitle">
          Skills organized by area, marked honestly as Learning, Practicing or Experienced — no
          inflated percentages.
        </p>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
          <button
            role="tab"
            aria-selected={active === 'all'}
            onClick={() => setActive('all')}
            className={`chip transition-colors ${active === 'all' ? 'border-cyan-400/50 text-cyan-400' : 'hover:text-slate-200'}`}
          >
            All
          </button>
          {skillCategories.map((c) => {
            const Icon = iconMap[c.icon];
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={active === c.id}
                onClick={() => setActive(c.id)}
                className={`chip transition-colors ${active === c.id ? 'border-cyan-400/50 text-cyan-400' : 'hover:text-slate-200'}`}
              >
                {Icon && <Icon size={13} />} {c.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {visible.map((cat) => {
            const CatIcon = iconMap[cat.icon];
            return (
              <div key={cat.id} className="card p-6">
                <div className="flex items-center gap-3 mb-5">
                  {CatIcon && <CatIcon size={18} className="text-cyan-400" />}
                  <h3 className="font-semibold">{cat.label}</h3>
                  <span className="ml-auto text-xs text-slate-500">{cat.skills.length}</span>
                </div>
                <ul className="space-y-2.5">
                  {cat.skills.map((s) => {
                    const SIcon = iconMap[s.icon];
                    return (
                      <li
                        key={s.name + cat.id}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-slate-800/60 bg-slate-900/30 hover:border-cyan-400/30 hover:bg-slate-900/60 transition-all"
                      >
                        {SIcon && <SIcon size={15} className="text-slate-400 shrink-0" />}
                        <span className="text-sm text-slate-200 flex-1">{s.name}</span>
                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${levelColors[s.level]}`}>
                          {s.level}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          {proficiencyLegend.map((l) => (
            <span key={l.level} className="flex items-center gap-2 text-xs text-slate-500">
              <span className="w-2 h-2 rounded-full" style={{ background: l.color }} />
              <strong className="text-slate-400 font-medium">{l.level}</strong> — {l.note}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
