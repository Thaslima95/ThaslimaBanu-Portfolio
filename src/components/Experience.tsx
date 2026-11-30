import { Briefcase } from 'lucide-react';
import { experience } from '../data/profile';
import Section from './ui/Section';
import Reveal from './ui/Reveal';
import Tag from './ui/Tag';

export default function Experience() {
  return (
    <Section
      id="experience"
      number="03"
      label="Experience"
      tone="sand"
      title={
        <>
          From enterprise integration to <span className="accent">product engineering.</span>
        </>
      }
      intro="Freelance web development, full stack product work and enterprise support — the path that shaped how I build."
    >
      <ol className="relative">
        {/* rail */}
        <span aria-hidden="true" className="absolute left-[19px] top-2 bottom-2 w-px bg-line-strong md:left-[calc(25%+19px)]" />
        {experience.map((e, i) => {
          const current = e.period === 'Current';
          return (
            <Reveal as="li" key={`${e.org}-${e.role}`} delay={Math.min(i * 0.04, 0.16)} className="relative grid gap-3 pb-6 last:pb-0 md:grid-cols-4 md:gap-0">
              {/* period (desktop left column) */}
              <div className="hidden pt-5 pr-8 text-right md:block">
                <span className={`inline-block rounded-full px-3 py-1.5 font-mono text-[13px] font-medium ${current ? 'bg-cobalt text-white' : 'bg-surface text-navy'}`}>
                  {e.period}
                </span>
              </div>

              <div className="relative pl-14 md:col-span-3">
                {/* node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-4 flex h-10 w-10 items-center justify-center rounded-full border-4 border-sand ${
                    current ? 'bg-cobalt text-white' : 'bg-navy text-white'
                  }`}
                >
                  <Briefcase className="h-4 w-4" />
                </span>

                <article className={`rounded-3xl p-6 transition-all duration-300 hover:-translate-y-0.5 sm:p-7 ${current ? 'bg-surface shadow-lift ring-2 ring-cobalt/30' : 'card hover:shadow-lift'}`}>
                  <p className="mb-3 font-mono text-[13px] font-medium text-cobalt md:hidden">{e.period}</p>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-xl font-bold tracking-tight sm:text-[22px]">{e.role}</h3>
                  </div>
                  <p className="mt-1 text-[16px] font-semibold text-cobalt-deep">{e.org}</p>
                  <p className="text-[15px] text-soft">{e.context}</p>

                  {e.points.length > 0 && (
                    <ul className="mt-5 grid gap-2.5 text-[16px] leading-relaxed text-slate lg:grid-cols-2 lg:gap-x-8">
                      {e.points.map((p) => (
                        <li key={p} className="relative pl-5 before:absolute before:left-0 before:top-[0.6em] before:h-2 before:w-2 before:rounded-full before:bg-cobalt/70">
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                  {e.stack && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {e.stack.map((s) => (
                        <Tag key={s}>{s}</Tag>
                      ))}
                    </div>
                  )}
                </article>
              </div>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
