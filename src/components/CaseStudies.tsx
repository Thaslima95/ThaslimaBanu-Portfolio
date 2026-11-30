import { ArrowUpRight, Lock } from 'lucide-react';
import { caseStudies, type CaseStudy, type CaseStudySection } from '../data/profile';
import Section from './ui/Section';
import Reveal from './ui/Reveal';
import Tag from './ui/Tag';

export default function CaseStudies() {
  const full = caseStudies.filter((c) => c.depth === 'full');
  const compact = caseStudies.filter((c) => c.depth === 'compact');
  return (
    <Section
      id="case-studies"
      number="05"
      label="Case studies"
      tone="white"
      title={
        <>
          How the work <span className="accent">actually got done.</span>
        </>
      }
      intro="The context, my role and the technical decisions behind each project — described accurately, with confidential details left out."
    >
      <div className="space-y-6">
        {full.map((c) => (
          <FullCase key={c.id} c={c} />
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {compact.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.05}>
            <CompactCase c={c} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function FullCase({ c }: { c: CaseStudy }) {
  return (
    <Reveal>
      <article id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-28 rounded-[32px] bg-canvas p-5 ring-1 ring-line sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* sticky summary */}
          <header className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">
                <span className="text-cobalt">Case {c.index}</span> · {c.type}
              </p>
              <h3 id={`${c.id}-title`} className="mt-4 text-3xl font-extrabold leading-[1.05] tracking-[-0.035em] text-balance sm:text-[2.6rem]">
                {c.title}
              </h3>
              <p className="mt-3 text-[16px] font-semibold text-cobalt-deep">{c.role}</p>
              <p className="mt-5 text-[17px] leading-relaxed text-slate text-pretty">{c.lede}</p>
              <p className="eyebrow mt-8">Stack</p>
              {c.stackGroups ? (
                <div className="mt-3 space-y-4">
                  {c.stackGroups.map((g) => (
                    <div key={g.label}>
                      <p className="text-xs font-semibold uppercase tracking-wide text-soft">{g.label}</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {g.items.map((s) => (
                          <Tag key={s} tone="accent">{s}</Tag>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-3 flex flex-wrap gap-2">
                  {c.stack.map((s) => (
                    <Tag key={s} tone="accent">{s}</Tag>
                  ))}
                </div>
              )}
              {c.live && <LiveButton c={c} />}
            </div>
          </header>

          {/* sections */}
          <div className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-8">
            {c.sections.map((s, i) => (
              <div key={s.heading} className={`card p-6 sm:p-7 ${i === 0 || s.wide ? 'sm:col-span-2' : ''}`}>
                <SectionBody s={s} index={i} />
              </div>
            ))}
            {c.note && <Note text={c.note} className="sm:col-span-2" />}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function CompactCase({ c }: { c: CaseStudy }) {
  return (
    <article id={c.id} aria-labelledby={`${c.id}-title`} className="card flex h-full scroll-mt-28 flex-col p-6 sm:p-8">
      <p className="eyebrow">
        <span className="text-cobalt">Case {c.index}</span>
      </p>
      <h3 id={`${c.id}-title`} className="mt-3 text-2xl font-extrabold tracking-[-0.03em]">{c.title}</h3>
      <p className="mt-1 text-[15px] font-semibold text-cobalt-deep">{c.role}</p>
      <p className="text-sm text-soft">{c.type}</p>
      <p className="mt-4 text-[16px] leading-relaxed text-slate">{c.lede}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {c.stack.map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>
      <div className="mt-6 flex-1 space-y-6 border-t border-line pt-6">
        {c.sections.map((s, i) => (
          <div key={s.heading}>
            <SectionBody s={s} index={i} compact />
          </div>
        ))}
      </div>
      {c.note && <Note text={c.note} className="mt-6" />}
      {c.live && <LiveButton c={c} />}
    </article>
  );
}

function SectionBody({ s, index, compact = false }: { s: CaseStudySection; index: number; compact?: boolean }) {
  return (
    <>
      <h4 className={`flex items-center gap-3 font-bold ${compact ? 'text-base' : 'text-lg'}`}>
        {!compact && (
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cobalt-soft font-mono text-xs text-cobalt">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
        {s.heading}
      </h4>
      {s.body && <p className="mt-3 text-[16px] leading-relaxed text-slate text-pretty">{s.body}</p>}
      {s.list && (
        <ul className="mt-3 space-y-2">
          {s.list.map((li) => (
            <li
              key={li}
              className="relative pl-5 text-[16px] leading-relaxed text-slate before:absolute before:left-0 before:top-[0.6em] before:h-2 before:w-2 before:rounded-full before:bg-cobalt/70"
            >
              {li}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function LiveButton({ c }: { c: CaseStudy }) {
  return (
    <a
      href={c.live}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-cobalt px-5 py-3 text-[15px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-cobalt-deep"
    >
      Visit {c.liveLabel} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function Note({ text, className = '' }: { text: string; className?: string }) {
  return (
    <p className={`flex items-start gap-2.5 rounded-2xl bg-mist px-4 py-3 text-sm leading-relaxed text-slate ${className}`}>
      <Lock className="mt-0.5 h-4 w-4 shrink-0 text-soft" aria-hidden="true" />
      {text}
    </p>
  );
}
