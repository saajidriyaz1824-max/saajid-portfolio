import { Rocket, Flag } from 'lucide-react';
import { journey } from '@/data/social';

export default function Journey() {
  return (
    <section id="journey" className="section bg-[#0a0f1c]/50">
      <div className="container-main">
        <span className="section-tag">Experience & Learning Journey</span>
        <h2 className="section-title">From fundamentals to intelligent systems</h2>
        <p className="section-subtitle">
          An honest student journey — no invented job titles. Internships, research and
          professional experience will be added here as they happen.
        </p>

        <div className="mt-12 relative max-w-3xl mx-auto">
          <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-400/60 via-blue-500/40 to-transparent" aria-hidden="true" />
          <ol className="space-y-8">
            {journey.map((step, i) => {
              const last = i === journey.length - 1;
              return (
                <li key={step.title} className="relative pl-14">
                  <span
                    className={`absolute left-0 top-0 w-10 h-10 rounded-full border flex items-center justify-center ${
                      last
                        ? 'bg-gradient-to-br from-cyan-400 to-blue-600 border-transparent text-[#05070d]'
                        : 'bg-[#0a0f1c] border-cyan-400/40 text-cyan-400'
                    }`}
                  >
                    {last ? <Flag size={16} /> : <Rocket size={15} />}
                  </span>
                  <div className="card p-5">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-400">{step.period}</span>
                    <h3 className="font-semibold mt-1">{step.title}</h3>
                    <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">{step.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
