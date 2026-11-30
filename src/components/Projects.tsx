import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { projects, type Project } from '../data/profile';
import Section from './ui/Section';
import Reveal from './ui/Reveal';
import Tag from './ui/Tag';
import ProjectVisual from './ProjectVisual';

export default function Projects() {
  return (
    <Section
      id="projects"
      number="04"
      label="Featured projects"
      title={
        <>
          Selected work — <span className="accent">shipped, live and in production.</span>
        </>
      }
      intro="Two live websites for Singapore organisations, full stack product work, backend API integration and enterprise support."
    >
      <div className="space-y-8 sm:space-y-10">
        {projects.map((p, i) => (
          <Reveal key={p.id}>
            <ProjectRow project={p} flip={i % 2 === 1} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ProjectRow({ project: p, flip }: { project: Project; flip: boolean }) {
  return (
    <article
      aria-labelledby={`${p.id}-name`}
      className="group grid items-center gap-8 rounded-[32px] border border-line bg-surface p-4 shadow-card transition-shadow duration-500 hover:shadow-lift sm:p-6 lg:grid-cols-12 lg:gap-12 lg:p-8"
    >
      {/* layered preview */}
      <div className={`relative lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <div
          aria-hidden="true"
          className={`absolute inset-0 rounded-[24px] bg-sand transition-transform duration-700 ${
            flip ? '-rotate-2 group-hover:-rotate-3' : 'rotate-2 group-hover:rotate-3'
          }`}
        />
        <div className="relative transition-transform duration-700 group-hover:-translate-y-1">
          <ProjectVisual project={p} />
        </div>
      </div>

      {/* content */}
      <div className={`px-2 pb-2 lg:col-span-5 lg:px-0 lg:pb-0 ${flip ? 'lg:order-1' : ''}`}>
        <div className="flex items-center gap-3">
          <span className="font-display text-4xl font-extrabold tracking-tight text-cobalt/25">{p.index}</span>
          <span className="eyebrow">{p.kind}</span>
        </div>
        <h3 id={`${p.id}-name`} className="mt-4 text-[1.75rem] font-bold leading-tight tracking-[-0.03em] sm:text-4xl">
          {p.name}
        </h3>
        <p className="mt-4 text-[17px] leading-relaxed text-slate text-pretty">{p.summary}</p>

        <p className="mt-6 text-sm font-bold text-navy">My contributions</p>
        <ul className="mt-3 space-y-2">
          {p.contributions.map((c) => (
            <li key={c} className="flex items-start gap-3 text-[16px] text-slate">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cobalt-soft text-cobalt">
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
              </span>
              {c}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <Tag key={s} tone="accent">{s}</Tag>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`#case-${p.id}`}
            className="group/btn inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-[15px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-cobalt"
          >
            Read case study
            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" aria-hidden="true" />
            <span className="sr-only">: {p.name}</span>
          </a>
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-[15px] font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-cobalt hover:text-cobalt"
            >
              Visit live website <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">: {p.liveLabel} (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
