import { m as motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download, Mail, MapPin, Sparkles } from 'lucide-react';
import { heroFacts, profile, projects } from '../data/profile';
import Button from './ui/Button';
import { GitHubIcon, LinkedInIcon } from './ui/Icons';

const ease = [0.22, 1, 0.36, 1] as const;
const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

export default function Hero() {
  const fact = (label: string) => heroFacts.find((f) => f.label === label)?.value ?? '';
  const liveSites = projects.filter((p) => p.live);

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_30%,black,transparent)]" />

      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* ── Left: identity ── */}
          <div className="lg:col-span-7">
            <motion.div {...fade(0)} className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-sm font-medium text-navy shadow-card">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/50 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {profile.availability}
              </span>
            </motion.div>

            <motion.h1
              id="hero-title"
              {...fade(0.05)}
              className="mt-7 text-display font-extrabold tracking-[-0.05em]"
            >
              Thaslima <span className="block">Banu<span className="text-cobalt" aria-hidden="true">.</span></span>
              <span className="sr-only"> — {profile.title}</span>
            </motion.h1>

            <motion.p {...fade(0.12)} className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-xl font-semibold text-navy sm:text-2xl">
              React.js Developer
              <span className="hidden h-1.5 w-1.5 rounded-full bg-cobalt sm:inline-block" aria-hidden="true" />
              Full Stack Developer
            </motion.p>

            <motion.p {...fade(0.18)} className="mt-6 max-w-2xl text-lg leading-relaxed text-slate text-pretty sm:text-xl">
              {profile.headline.lead} <strong className="font-semibold text-cobalt">{profile.headline.accent}</strong>{' '}
              {profile.headline.tail} {profile.introShort}
            </motion.p>

            <motion.div {...fade(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="#projects" icon={<ArrowRight className="h-4 w-4" />}>View projects</Button>
              <Button href={profile.resume} download={profile.resumeFileName} variant="ghost" icon={<Download className="h-4 w-4" />}>
                Download résumé
              </Button>
              <Button href="#contact" variant="ghost" icon={<Mail className="h-4 w-4" />}>Contact me</Button>
            </motion.div>

            <motion.div {...fade(0.3)} className="mt-7 flex items-center gap-2">
              <SocialIcon href={profile.github} label="GitHub"><GitHubIcon className="h-5 w-5" /></SocialIcon>
              <SocialIcon href={profile.linkedin} label="LinkedIn"><LinkedInIcon className="h-5 w-5" /></SocialIcon>
              <span className="ml-3 inline-flex items-center gap-1.5 text-sm text-soft">
                <MapPin className="h-4 w-4" aria-hidden="true" /> {profile.location}
              </span>
            </motion.div>
          </div>

          {/* ── Right: technology visual ── */}
          <motion.div {...fade(0.2)} className="relative lg:col-span-5" aria-hidden="true">
            <TechVisual />
          </motion.div>
        </div>

        {/* ── Bento information panel ── */}
        <motion.div {...fade(0.35)} aria-label="At a glance" role="region" className="mt-16 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-12">
          <div className="card flex items-center gap-5 p-6 lg:col-span-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-navy font-display text-xl font-extrabold text-white">
              TB
            </div>
            <div>
              <p className="font-display text-lg font-bold text-navy">{profile.name}</p>
              <p className="text-[15px] text-slate">{fact('Based in')}</p>
            </div>
          </div>

          <div className="card p-6 lg:col-span-4">
            <p className="eyebrow">Focus</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {['React.js', 'TypeScript', 'Node.js'].map((s) => (
                <span key={s} className="rounded-full bg-cobalt-soft px-3.5 py-1.5 text-[15px] font-semibold text-cobalt-deep">{s}</span>
              ))}
            </div>
          </div>

          <a href="#case-simigo" className="group rounded-3xl bg-cobalt p-6 text-white shadow-lift transition-transform duration-300 hover:-translate-y-1 sm:col-span-2 lg:col-span-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-white/70">Currently</p>
            <p className="mt-3 font-display text-lg font-semibold leading-snug">{fact('Currently')}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-white/80 group-hover:text-white">
              Read case study <ArrowRight className="h-4 w-4" />
            </span>
          </a>

          <div className="card p-6 sm:col-span-2 lg:col-span-7">
            <p className="eyebrow">Shipped · live websites</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {liveSites.map((p) => (
                <li key={p.id}>
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-2xl bg-mist px-4 py-3.5 transition-colors hover:bg-cobalt-soft"
                  >
                    <span>
                      <span className="block font-semibold text-navy">{p.name}</span>
                      <span className="text-sm text-soft">{p.liveLabel}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-cobalt" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-navy p-6 text-white sm:col-span-2 lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-white/60">Background</p>
            <p className="mt-3 font-display text-lg font-semibold leading-snug">{fact('Background')}</p>
            <p className="mt-2 text-[15px] text-white/70">In software since 2016 — Infosys, Pyramidion Solutions and freelance.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-navy transition-all hover:-translate-y-0.5 hover:border-cobalt hover:text-cobalt"
    >
      {children}
    </a>
  );
}

/** Layered composition: code editor + stack card + floating badges. Decorative. */
function TechVisual() {
  const k = 'text-[#8ea6ff]';
  const s = 'text-[#f5c98a]';
  const p = 'text-white/55';
  return (
    <div className="relative mx-auto max-w-[520px] pb-10 pl-6 pt-6 sm:pl-10">
      {/* back card */}
      <div className="absolute right-0 top-0 h-[78%] w-[82%] rotate-[4deg] rounded-[28px] border border-line bg-sand" />

      {/* editor */}
      <div className="relative overflow-hidden rounded-[24px] bg-navy shadow-lift">
        <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
          <span className="h-3 w-3 rounded-full bg-[#ff6b5f]" />
          <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-xs text-white/50">developer.ts</span>
        </div>
        <pre className="overflow-hidden px-5 py-5 font-mono text-[13px] leading-7 text-white sm:text-sm">
          <code>
            <span className={k}>const</span> developer = {'{'}{'\n'}
            {'  '}name: <span className={s}>'Thaslima Banu'</span>,{'\n'}
            {'  '}role: [<span className={s}>'React.js'</span>, <span className={s}>'Full Stack'</span>],{'\n'}
            {'  '}stack: [<span className={s}>'TypeScript'</span>, <span className={s}>'Node.js'</span>,{'\n'}
            {'          '}<span className={s}>'MongoDB'</span>, <span className={s}>'MySQL'</span>],{'\n'}
            {'  '}openTo: <span className={s}>'remote'</span>,{'\n'}
            {'}'};{'\n'}
            {'\n'}
            <span className={p}>{'// ships accessible, fast interfaces'}</span>{'\n'}
            <span className={k}>export default</span> developer;
          </code>
        </pre>
      </div>

      {/* floating stack chip */}
      <div className="absolute -bottom-1 -left-1 flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 shadow-lift sm:-left-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt-soft">
          <ReactMark />
        </span>
        <span>
          <span className="block font-display text-sm font-bold text-navy">React.js</span>
          <span className="block text-xs text-soft">Primary specialisation</span>
        </span>
      </div>

      {/* floating badge */}
      <div className="absolute -right-2 top-2 hidden items-center gap-2 rounded-full bg-cobalt px-4 py-2 text-sm font-semibold text-white shadow-lift sm:inline-flex">
        <Sparkles className="h-4 w-4" /> SEO · Performance
      </div>
    </div>
  );
}

function ReactMark() {
  return (
    <svg viewBox="-11.5 -10.23 23 20.46" className="h-6 w-6 text-cobalt" fill="none" stroke="currentColor" strokeWidth="1">
      <circle r="2.05" fill="currentColor" stroke="none" />
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </svg>
  );
}
