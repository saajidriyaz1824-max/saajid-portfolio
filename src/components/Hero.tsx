import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download, Mail, Sparkles } from 'lucide-react';
import { profile } from '@/data/profile';

function NeuralOrb() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes: { x: number; y: number; vx: number; vy: number }[] = [];
    const N = 42;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = r.width * window.devicePixelRatio;
      canvas.height = r.height * window.devicePixelRatio;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < N; i++) {
      nodes.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.002,
        vy: (Math.random() - 0.5) * 0.002,
      });
    }

    const draw = () => {
      const r = canvas.getBoundingClientRect();
      const w = r.width;
      const h = r.height;
      ctx.clearRect(0, 0, w, h);

      for (const n of nodes) {
        if (!reduce) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > 1) n.vx *= -1;
          if (n.y < 0 || n.y > 1) n.vy *= -1;
        }
      }

      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = (nodes[i].x - nodes[j].x) * w;
          const dy = (nodes[i].y - nodes[j].y) * h;
          const d = Math.hypot(dx, dy);
          if (d < 110) {
            ctx.strokeStyle = `rgba(34, 211, 238, ${0.14 * (1 - d / 110)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x * w, nodes[i].y * h);
            ctx.lineTo(nodes[j].x * w, nodes[j].y * h);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = 'rgba(103, 232, 249, 0.7)';
        ctx.beginPath();
        ctx.arc(n.x * w, n.y * h, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="relative w-full aspect-square max-w-[420px] mx-auto">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/15 via-blue-600/10 to-violet-600/10 blur-3xl" />
      <div className="absolute inset-6 rounded-full border border-cyan-400/20 animate-[spin_24s_linear_infinite]">
        <span className="absolute -top-1 left-1/2 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
      </div>
      <div className="absolute inset-14 rounded-full border border-blue-400/20 animate-[spin_16s_linear_infinite_reverse]">
        <span className="absolute top-1/2 -right-1 w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.9)]" />
      </div>
      <div className="absolute inset-0 rounded-full border border-violet-400/15 animate-[spin_32s_linear_infinite]">
        <span className="absolute bottom-2 left-8 w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.9)]" />
      </div>
      <canvas ref={canvasRef} className="absolute inset-16 rounded-full" aria-hidden="true" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-3xl font-bold text-[#05070d] shadow-[0_0_50px_rgba(34,211,238,0.35)]">
          {profile.initials}
        </div>
      </div>
    </div>
  );
}

function RotatingRole() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % profile.roles.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="text-cyan-400 font-semibold inline-block min-h-[1.5em]" aria-live="polite">
      {profile.roles[index]}
      <span className="inline-block w-0.5 h-[1em] bg-cyan-400 ml-1 align-middle animate-pulse" />
    </span>
  );
}

export default function Hero() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="min-h-screen flex items-center pt-[var(--nav-height)] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(148,163,184,1) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,1) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
      </div>

      <div className="container-main grid lg:grid-cols-2 gap-14 items-center relative">
        <div className="text-center lg:text-left">
          <span className="section-tag">
            <Sparkles size={13} />
            Computer Science & Artificial Intelligence
          </span>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            {profile.name}
          </h1>

          <p className="mt-4 text-xl sm:text-2xl font-semibold bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-400 bg-clip-text text-transparent">
            {profile.tagline}
          </p>

          <div className="mt-5 text-lg h-7">
            <RotatingRole />
          </div>

          <p className="mt-5 text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            {profile.intro}
          </p>

          <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3">
            <button onClick={() => go('projects')} className="btn btn-primary">
              Explore My Projects <ArrowRight size={16} />
            </button>
            {profile.resumeUrl ? (
              <a href={profile.resumeUrl} download className="btn btn-secondary">
                <Download size={16} /> Download Resume
              </a>
            ) : (
              <button className="btn btn-secondary opacity-60 cursor-not-allowed" title="Resume coming soon" disabled>
                <Download size={16} /> Download Resume
              </button>
            )}
            <button onClick={() => go('contact')} className="btn btn-secondary">
              <Mail size={16} /> Contact Me
            </button>
          </div>
        </div>

        <div className="hidden sm:block">
          <NeuralOrb />
        </div>
      </div>
    </section>
  );
}
