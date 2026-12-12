import { useState } from 'react';
import { Mail, Copy, Check, Send, AlertCircle, ShieldCheck } from 'lucide-react';
import { profile } from '@/data/profile';
import { socialLinks } from '@/data/social';
import { Github, Linkedin, Instagram, Youtube } from 'lucide-react';

const socialIcons: Record<string, React.ComponentType<{ size?: number | string; className?: string }>> = {
  Github, Linkedin, Instagram, Youtube, Mail,
};

interface FormState { name: string; email: string; subject: string; message: string; }
type Feedback = { type: 'success' | 'error'; text: string } | null;

// Contact form endpoint. Create a free form at https://formspree.io
// and set the form ID here (e.g. "https://formspree.io/f/abcdwxyz").
const FORMSPREE_ENDPOINT = '';

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const e: Partial<FormState> = {};
    if (form.name.trim().length < 2) e.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email.';
    if (form.subject.trim().length < 3) e.subject = 'Please add a subject.';
    if (form.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setFeedback(null);
    if (!validate()) return;

    if (!FORMSPREE_ENDPOINT) {
      setFeedback({
        type: 'error',
        text: 'Form delivery is not configured yet. Please reach out via GitHub or any social link — or add a Formspree form ID to enable direct messages.',
      });
      return;
    }

    setSending(true);
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setFeedback({ type: 'success', text: 'Message sent successfully. I will get back to you soon.' });
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setFeedback({ type: 'error', text: 'Something went wrong sending the message. Please try again.' });
      }
    } catch {
      setFeedback({ type: 'error', text: 'Network error — please check your connection and try again.' });
    } finally {
      setSending(false);
    }
  };

  const copyEmail = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setFeedback({ type: 'error', text: 'Could not copy to clipboard.' });
    }
  };

  const inputCls = (err?: string) =>
    `w-full bg-slate-900/60 border rounded-lg px-4 py-3 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none transition-colors ${
      err ? 'border-red-500/60' : 'border-slate-800 focus:border-cyan-400/50'
    }`;

  return (
    <section id="contact" className="section bg-[#0a0f1c]/50">
      <div className="container-main">
        <span className="section-tag">Contact</span>
        <h2 className="section-title">Let's build something together</h2>
        <p className="section-subtitle">
          Open to student collaborations, learning opportunities and conversations about AI and
          machine learning.
        </p>

        <div className="mt-12 grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6">
              <h3 className="font-semibold flex items-center gap-2 mb-2">
                <Mail size={17} className="text-cyan-400" /> Email
              </h3>
              {profile.email ? (
                <div className="flex items-center gap-2 mt-3">
                  <a href={`mailto:${profile.email}`} className="text-sm text-slate-300 hover:text-cyan-400 truncate">
                    {profile.email}
                  </a>
                  <button
                    onClick={copyEmail}
                    className="p-2 rounded-lg border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/40 transition-colors"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  </button>
                </div>
              ) : (
                <p className="text-sm text-slate-500 mt-2">Email address coming soon.</p>
              )}
            </div>

            <div className="card p-6">
              <h3 className="font-semibold mb-4">Find me online</h3>
              <ul className="space-y-3">
                {socialLinks.map((s) => {
                  const Icon = socialIcons[s.icon];
                  const enabled = Boolean(s.url);
                  return (
                    <li key={s.id}>
                      {enabled ? (
                        <a
                          href={s.url!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-slate-800/60 hover:border-cyan-400/40 hover:bg-slate-900/60 transition-all group"
                        >
                          {Icon && <Icon size={17} className="text-slate-400 group-hover:text-cyan-400 transition-colors" />}
                          <span className="text-sm text-slate-300">{s.label}</span>
                          <span className="ml-auto text-xs text-slate-500">{s.handle}</span>
                        </a>
                      ) : (
                        <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-slate-800/30 opacity-50">
                          {Icon && <Icon size={17} className="text-slate-600" />}
                          <span className="text-sm text-slate-500">{s.label}</span>
                          <span className="ml-auto text-xs text-slate-600">placeholder</span>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <form onSubmit={onSubmit} noValidate className="lg:col-span-3 card p-8 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="cf-name" className="block text-xs font-medium text-slate-400 mb-1.5">Full Name</label>
                <input
                  id="cf-name" type="text" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name" className={inputCls(errors.name)}
                  autoComplete="name"
                />
                {errors.name && <p className="text-xs text-red-400 mt-1.5">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="cf-email" className="block text-xs font-medium text-slate-400 mb-1.5">Email Address</label>
                <input
                  id="cf-email" type="email" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com" className={inputCls(errors.email)}
                  autoComplete="email"
                />
                {errors.email && <p className="text-xs text-red-400 mt-1.5">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="cf-subject" className="block text-xs font-medium text-slate-400 mb-1.5">Subject</label>
              <input
                id="cf-subject" type="text" value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="What is this about?" className={inputCls(errors.subject)}
              />
              {errors.subject && <p className="text-xs text-red-400 mt-1.5">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="cf-message" className="block text-xs font-medium text-slate-400 mb-1.5">Message</label>
              <textarea
                id="cf-message" rows={5} value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your idea, question or opportunity..."
                className={`${inputCls(errors.message)} resize-y`}
              />
              {errors.message && <p className="text-xs text-red-400 mt-1.5">{errors.message}</p>}
            </div>

            {feedback && (
              <div
                role="alert"
                className={`flex items-start gap-2.5 rounded-lg p-3.5 text-sm ${
                  feedback.type === 'success'
                    ? 'bg-emerald-400/10 border border-emerald-400/30 text-emerald-300'
                    : 'bg-red-400/10 border border-red-400/30 text-red-300'
                }`}
              >
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                {feedback.text}
              </div>
            )}

            <button type="submit" disabled={sending} className="btn btn-primary disabled:opacity-60">
              <Send size={15} /> {sending ? 'Sending…' : 'Send Message'}
            </button>

            <p className="flex items-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck size={13} className="text-emerald-400" />
              Your details are only used to reply to your message.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
