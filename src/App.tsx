import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Dashboard from '@/components/Dashboard';
import Journey from '@/components/Journey';
import Education from '@/components/Education';
import Certificates from '@/components/Certificates';
import GitHubSection from '@/components/GitHubSection';
import Terminal from '@/components/Terminal';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import CommandPalette from '@/components/CommandPalette';

function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setPct(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-0.5 bg-transparent" aria-hidden="true">
      <div
        className="h-full bg-gradient-to-r from-cyan-400 to-blue-600 transition-[width] duration-150"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export default function App() {
  return (
    <div className="bg-[#05070d] text-slate-100 min-h-screen">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Dashboard />
        <Journey />
        <Education />
        <Certificates />
        <GitHubSection />
        <Terminal />
        <Contact />
      </main>
      <Footer />
      <CommandPalette />
    </div>
  );
}
