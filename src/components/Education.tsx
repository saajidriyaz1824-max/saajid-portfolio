import { GraduationCap, BookMarked, FolderKanban, Award, ImageOff } from 'lucide-react';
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
              {education.logo ? (
                <img src={education.logo} alt={`${education.shortName} logo`} className="w-14 h-14 object-contain rounded" />
              ) : (
                <div className="flex flex-col items-center text-slate-500">
                  <ImageOff size={20} />
                  <span className="text-[9px] mt-1">logo placeholder</span>
                </div>
              )}
            </div>

            <div className="flex-1">
              <h3 className="text-xl font-semibold">{education.institution}</h3>
              <p className="mt-1.5 text-cyan-400 font-medium">{education.degree}</p>
              <p className="text-slate-400 text-sm mt-1">{education.branch}</p>
              <span className="chip mt-3">Currently: {education.semester}</span>
            </div>

            <div className="flex items-start gap-3 text-slate-400 text-sm md:max-w-xs">
              <GraduationCap size={18} className="text-cyan-400 shrink-0 mt-0.5" />
              <p>
                No CGPA, marks or academic awards are shown yet — they will be added with verified
                results only.
              </p>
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
              <p className="text-sm text-slate-500 italic">
                Certificates will appear here as they are earned and verified.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
