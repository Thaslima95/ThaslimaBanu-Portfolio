import { Code2, Layers, LifeBuoy, Globe2, ChevronDown } from 'lucide-react';
import { about, profile } from '../data/profile';
import Section from './ui/Section';
import Reveal from './ui/Reveal';

const principleIcons = [Code2, Layers, LifeBuoy, Globe2];

export default function About() {
  return (
    <Section
      id="about"
      number="01"
      label="About"
      tone="white"
      title={
        <>
          Frontend craft, <span className="accent">full stack</span> understanding.
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* statement */}
        <Reveal className="flex flex-col justify-between rounded-3xl bg-sand p-8 sm:p-10 lg:col-span-5">
          <p className="font-display text-2xl font-semibold leading-snug tracking-tight text-navy text-pretty sm:text-[1.75rem]">
            “{about.summary}”
          </p>
          <p className="mt-8 text-[17px] leading-relaxed text-slate">{profile.intro}</p>
          <details className="group mt-8 border-t border-line-strong pt-6">
            <summary className="flex cursor-pointer list-none items-center gap-2 font-semibold text-cobalt-deep [&::-webkit-details-marker]:hidden">
              Read my full story
              <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="mt-4 space-y-4 text-[16px] leading-relaxed text-slate">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </details>
        </Reveal>

        {/* highlights bento */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {about.highlights.map((h, i) => (
            <Reveal
              key={h.label}
              delay={i * 0.05}
              className={`group rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 ${
                i === 0 ? 'bg-navy text-white shadow-lift' : 'card hover:shadow-lift'
              }`}
            >
              <p className={`font-mono text-xs font-medium uppercase tracking-[0.16em] ${i === 0 ? 'text-white/60' : 'text-soft'}`}>{h.label}</p>
              <p className={`mt-6 font-display text-2xl font-bold tracking-tight ${i === 0 ? 'text-white' : 'text-navy'}`}>{h.value}</p>
              <p className={`mt-2 text-[15px] leading-relaxed ${i === 0 ? 'text-white/75' : 'text-slate'}`}>{h.body}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* principles */}
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {about.principles.map((p, i) => {
          const Icon = principleIcons[i] ?? Code2;
          return (
            <Reveal as="li" key={p.title} delay={i * 0.05} className="rounded-3xl border border-line bg-canvas p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cobalt-soft text-cobalt">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold tracking-tight">{p.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-slate">{p.body}</p>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
