import { Award, BadgeCheck, Trophy } from 'lucide-react';
import { education } from '@/data/profile';

export default function Certificates() {
  const certs = education.certificates;

  return (
    <section id="certificates" className="section bg-[#0a0f1c]/50">
      <div className="container-main">
        <span className="section-tag">Certifications & Achievements</span>
        <h2 className="section-title">Verified milestones</h2>
        <p className="section-subtitle">
          Only real, verifiable credentials are shown. This section fills in as certificates and
          achievements are earned.
        </p>

        {certs.length === 0 ? (
          <div className="mt-12 card p-12 flex flex-col items-center text-center max-w-lg mx-auto">
            <span className="w-16 h-16 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center mb-5">
              <Award size={28} className="text-cyan-400" />
            </span>
            <h3 className="text-lg font-semibold">Nothing here yet — and that's honest</h3>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              No certificates or competition achievements have been added yet. Rather than show
              placeholder credentials, this gallery will populate with real ones — each with its
              issuing organization, date, credential ID and verification link.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {certs.map((c) => (
              <div key={c} className="card p-6">
                <div className="h-28 rounded-lg bg-gradient-to-br from-cyan-400/10 to-blue-600/10 border border-slate-800/60 flex items-center justify-center mb-4">
                  <Award size={28} className="text-cyan-400/70" />
                </div>
                <h3 className="font-semibold flex items-start gap-2">
                  <BadgeCheck size={16} className="text-emerald-400 shrink-0 mt-0.5" /> {c}
                </h3>
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {[
            { icon: Trophy, label: 'Hackathons' },
            { icon: BadgeCheck, label: 'Coding Competitions' },
            { icon: Award, label: 'Workshops & Research' },
          ].map((a) => (
            <div key={a.label} className="card p-5 flex items-center gap-3 justify-center text-slate-400">
              <a.icon size={18} className="text-cyan-400" />
              <span className="text-sm">{a.label} — coming soon</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
