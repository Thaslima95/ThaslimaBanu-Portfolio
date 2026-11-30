import { LayoutTemplate, Plug, Database, Radio, Search, Bug } from 'lucide-react';
import { expertise } from '../data/profile';
import Section from './ui/Section';
import Reveal from './ui/Reveal';

const icons = [LayoutTemplate, Plug, Database, Radio, Search, Bug];

export default function Expertise() {
  return (
    <Section
      id="expertise"
      number="06"
      label="Technical expertise"
      tone="sand"
      title={
        <>
          Where I add value <span className="accent">on a team.</span>
        </>
      }
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {expertise.map((e, i) => {
          const Icon = icons[i] ?? LayoutTemplate;
          const featured = i === 0;
          return (
            <Reveal
              as="li"
              key={e.title}
              delay={(i % 3) * 0.05}
              className={`group rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${
                featured ? 'bg-navy text-white shadow-lift' : 'card hover:shadow-lift'
              }`}
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors ${
                  featured ? 'bg-cobalt text-white' : 'bg-cobalt-soft text-cobalt group-hover:bg-cobalt group-hover:text-white'
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className={`mt-6 text-xl font-bold tracking-tight ${featured ? 'text-white' : ''}`}>{e.title}</h3>
              <p className={`mt-2 text-[16px] leading-relaxed ${featured ? 'text-white/75' : 'text-slate'}`}>{e.body}</p>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
