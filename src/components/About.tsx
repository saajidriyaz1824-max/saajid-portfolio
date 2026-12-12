import { GraduationCap, Target, Heart, BookOpen, Lightbulb, Compass } from 'lucide-react';
import { profile, education, dashboard } from '@/data/profile';

export default function About() {
  const facts = [
    { icon: GraduationCap, label: 'Education', value: education.degree },
    { icon: BookOpen, label: 'Institution', value: education.institution },
    { icon: Compass, label: 'Current Semester', value: education.semester },
    { icon: Target, label: 'Career Target', value: 'AI / Machine Learning Engineer' },
    { icon: Heart, label: 'Primary Interests', value: 'AI, ML, Deep Learning, Full-Stack' },
  ];

  return (
    <section id="about" className="section">
      <div className="container-main">
        <span className="section-tag">About Me</span>
        <h2 className="section-title">Curious mind. Engineering focus.</h2>
        <p className="section-subtitle">
          A quick look at who I am, what I study, and where I am headed.
        </p>

        <div className="mt-12 grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 card p-8">
            <div className="flex items-center gap-3 mb-5">
              <Lightbulb className="text-cyan-400" size={22} />
              <h3 className="text-xl font-semibold">Introduction</h3>
            </div>
            <p className="text-slate-400 leading-relaxed">{profile.intro}</p>
            <p className="mt-4 text-slate-400 leading-relaxed">{profile.statement}</p>

            <div className="mt-8 flex items-center gap-3 mb-4">
              <Target className="text-cyan-400" size={20} />
              <h3 className="text-lg font-semibold">Career Objective</h3>
            </div>
            <p className="text-slate-400 leading-relaxed">
              To become an AI Engineer / Machine Learning Engineer and build intelligent systems
              that solve real-world problems.
            </p>

            <div className="mt-8 flex items-center gap-3 mb-4">
              <BookOpen className="text-cyan-400" size={20} />
              <h3 className="text-lg font-semibold">Learning Journey & Mindset</h3>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Currently in my 3rd semester, I focus on strong fundamentals — programming in C, Java
              and Python, data structures, and the math behind machine learning — while building
              small, real projects that push each concept into practice.
            </p>
          </div>

          <div className="lg:col-span-2 card p-8">
            <h3 className="text-lg font-semibold mb-6">At a Glance</h3>
            <ul className="space-y-5">
              {facts.map((f) => (
                <li key={f.label} className="flex items-start gap-4">
                  <span className="mt-0.5 w-9 h-9 shrink-0 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center">
                    <f.icon size={16} className="text-cyan-400" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-slate-500">{f.label}</span>
                    <span className="block text-sm text-slate-200 mt-0.5">{f.value}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-slate-800/60">
              <h4 className="text-sm font-semibold text-slate-300 mb-3">Current Learning Focus</h4>
              <p className="text-sm text-slate-400">{dashboard.learningFocus}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
