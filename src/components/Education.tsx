import { GraduationCap, Award } from 'lucide-react';
import { certifications, education } from '../data/profile';
import Section from './ui/Section';
import Reveal from './ui/Reveal';

export default function Education() {
  return (
    <Section id="education" number="07" label="Education" title={<>Education & <span className="accent">certifications</span></>}>
      <div className="grid gap-4 lg:grid-cols-12">
        <Reveal className="card flex flex-col justify-between p-8 sm:p-10 lg:col-span-5">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white">
            <GraduationCap className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="mt-10">
            <span className="inline-block rounded-full bg-cobalt-soft px-3 py-1.5 font-mono text-[13px] font-medium text-cobalt-deep">{education.period}</span>
            <h3 className="mt-4 text-2xl font-bold tracking-tight">{education.degree}</h3>
            <p className="mt-2 text-[16px] text-slate">{education.school}</p>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {certifications.map((c, i) => (
            <Reveal key={c.name} delay={0.05 + i * 0.05} className="card flex flex-col justify-between p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cobalt-soft text-cobalt">
                <Award className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="mt-10">
                <p className="eyebrow">Certification</p>
                <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight">{c.name}</h3>
                <p className="mt-2 text-[16px] font-medium text-cobalt-deep">{c.issuer}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
