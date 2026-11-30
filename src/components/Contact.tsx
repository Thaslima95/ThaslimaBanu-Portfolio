import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, MapPin, Phone, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import Reveal from './ui/Reveal';
import { GitHubIcon, LinkedInIcon } from './ui/Icons';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const links = [
    { href: profile.linkedin, label: 'LinkedIn', sub: 'thaslima-banu', icon: <LinkedInIcon className="h-5 w-5" />, external: true },
    { href: profile.github, label: 'GitHub', sub: 'Thaslima95', icon: <GitHubIcon className="h-5 w-5" />, external: true },
    { href: profile.phoneHref, label: 'Phone', sub: profile.phone, icon: <Phone className="h-5 w-5" aria-hidden="true" /> },
    { href: profile.resume, label: 'Résumé', sub: 'Download PDF', icon: <Download className="h-5 w-5" aria-hidden="true" />, download: true },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-canvas py-20 sm:py-28">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-[36px] bg-navy p-7 text-white sm:p-12 lg:p-16">
          <div aria-hidden="true" className="absolute -right-24 -top-24 hidden h-80 w-80 rounded-full border-[48px] border-cobalt/30 sm:block" />
          <div aria-hidden="true" className="absolute -right-6 top-40 hidden h-24 w-24 rounded-full bg-cobalt/40 sm:block" />

          <div className="relative grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-white/60">
                <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-cobalt px-2 text-[11px] text-white">08</span>
                Contact
              </p>
              <h2 id="contact-title" className="mt-6 text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[1] tracking-[-0.045em] text-white text-balance">
                Let’s build something <span className="text-[#8ea6ff]">great together.</span>
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
                I’m open to remote React.js, frontend and full stack JavaScript roles with international teams. The fastest way to reach me is email.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent('Opportunity for Thaslima Banu')}`}
                  className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-6 text-navy transition-all hover:-translate-y-0.5 hover:bg-cobalt-soft"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cobalt text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-[15px] font-semibold sm:text-lg">{profile.email}</span>
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-3 text-sm font-medium text-white/85 transition-colors hover:border-white/50 hover:text-white"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                  <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
                </button>
              </div>

              <p className="mt-8 inline-flex items-center gap-2 text-[15px] text-white/60">
                <MapPin className="h-4 w-4" aria-hidden="true" /> {profile.location} · Available for remote work across time zones
              </p>
            </div>

            <ul className="grid content-end gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    {...(l.download ? { download: profile.resumeFileName } : {})}
                    className="group flex items-center gap-4 rounded-2xl bg-white/[0.06] px-5 py-4 ring-1 ring-white/10 transition-all hover:bg-white/[0.12] hover:ring-white/25"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white">{l.icon}</span>
                    <span className="flex-1">
                      <span className="block font-semibold text-white">{l.label}</span>
                      <span className="block text-sm text-white/60">{l.sub}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-white/40 transition-colors group-hover:text-white" aria-hidden="true" />
                    {l.external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
