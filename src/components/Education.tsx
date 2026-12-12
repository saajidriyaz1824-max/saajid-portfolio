import { GraduationCap, BookMarked, FolderKanban, Award, BadgeCheck } from 'lucide-react';
import { education } from '@/data/profile';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container-main">
        <span className="section-tag">Education</span>
        <h2 className="section-title">Academic foundation</h2>
        <p className="section-subtitle">Where I study and what I am learning along the way.</p>

        <div className="mt-12 card p-8">
          <div className="flex flex-col md:flex-row gap-6 md:items-start">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-400/15 to-blue-600/15 border border-cyan-400/25 flex items-center justify-center shrink-0">
              <span className="text-lg font-bold tracking-wide bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {education.shortName}
              </span>
            </div>

            <div className="flex-1">
              <h3 className="text-xl font-semibold">{education.institution}</h3>
              <p className="mt-1.5 text-cyan-400 font-medium">{education.degree}</p>
              <p className="text-slate-400 text-sm mt-1">{education.branch}</p>
              <span className="chip mt-3">Currently: {education.semester}</span>
            </div>

            <div className="flex items-start gap-3 md:max-w-xs">
              <GraduationCap size={18} className="text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs uppercase tracking-wider text-slate-500">CGPA</span>
                <span className="block text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mt-0.5">
                  {education.cgpa}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-8 pt-8 border-t border-slate-800/60">
            <div>
              <h4 className="flex items-center gap-2 font-semibold mb-4">
                <BookMarked size={17} className="text-cyan-400" /> Relevant Subjects
              </h4>
              <div className="flex flex-wrap gap-2">
                {education.subjects.map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="flex items-center gap-2 font-semibold mb-4">
                <FolderKanban size={17} className="text-cyan-400" /> Academic Projects
              </h4>
              <ul className="space-y-2 text-sm text-slate-400">
                {education.academicProjects.map((p) => (
                  <li key={p} className="flex gap-2"><span className="text-cyan-400">▹</span>{p}</li>
                ))}
              </ul>
              <h4 className="flex items-center gap-2 font-semibold mt-6 mb-3">
                <Award size={17} className="text-cyan-400" /> Certificates
              </h4>
              <ul className="space-y-2 text-sm text-slate-400">
                {education.certificates.map((c) => (
                  <li key={c} className="flex gap-2">
                    <BadgeCheck size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
