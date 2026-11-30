import type { CSSProperties } from 'react';
import { Cable, CreditCard, Database, Layout, Server, Webhook, Wrench, Plug, type LucideIcon } from 'lucide-react';
import {
  siAxios,
  siCss,
  siExpress,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siKnexdotjs,
  siMongodb,
  siMongoose,
  siMysql,
  siNodedotjs,
  siPaypal,
  siPostman,
  siPuppeteer,
  siReact,
  siStripe,
  siSwagger,
  siTypescript,
  siVuedotjs,
  type SimpleIcon,
} from 'simple-icons';
import Section from './ui/Section';
import Reveal from './ui/Reveal';

type Skill = { name: string; brand?: SimpleIcon; fallback?: LucideIcon };
type Category = { title: string; icon: LucideIcon; span: string; cols: string; skills: Skill[] };

const categories: Category[] = [
  {
    title: 'Frontend Development',
    icon: Layout,
    span: 'lg:col-span-3',
    cols: 'sm:grid-cols-3',
    skills: [
      { name: 'React.js', brand: siReact },
      { name: 'Vue.js', brand: siVuedotjs },
      { name: 'JavaScript', brand: siJavascript },
      { name: 'HTML5', brand: siHtml5 },
      { name: 'CSS3', brand: siCss },
    ],
  },
  {
    title: 'Backend Development',
    icon: Server,
    span: 'lg:col-span-3',
    cols: 'sm:grid-cols-3',
    skills: [
      { name: 'Node.js', brand: siNodedotjs },
      { name: 'Express.js', brand: siExpress },
      { name: 'TypeScript', brand: siTypescript },
      { name: 'REST API Development', fallback: Webhook },
      { name: 'Axios', brand: siAxios },
    ],
  },
  {
    title: 'Database & Data Management',
    icon: Database,
    span: 'lg:col-span-2',
    cols: 'sm:grid-cols-2',
    skills: [
      { name: 'MySQL', brand: siMysql },
      { name: 'MongoDB', brand: siMongodb },
      { name: 'Knex.js', brand: siKnexdotjs },
      { name: 'Mongoose', brand: siMongoose },
    ],
  },
  {
    title: 'Payments & Third-party Integrations',
    icon: Plug,
    span: 'lg:col-span-2',
    cols: 'sm:grid-cols-2',
    skills: [
      { name: 'Stripe', brand: siStripe },
      { name: 'PayPal', brand: siPaypal },
      { name: 'Authorize.Net', fallback: CreditCard },
      { name: 'eSIM Vendor API Integrations', fallback: Cable },
    ],
  },
  {
    title: 'Development Tools',
    icon: Wrench,
    span: 'lg:col-span-2',
    cols: 'sm:grid-cols-2',
    skills: [
      { name: 'Git', brand: siGit },
      { name: 'GitHub', brand: siGithub },
      { name: 'Postman', brand: siPostman },
      { name: 'Swagger', brand: siSwagger },
      { name: 'Puppeteer', brand: siPuppeteer },
    ],
  },
];

export default function Skills() {
  return (
    <Section
      id="skills"
      number="02"
      label="Technical skills"
      title={
        <>
          The stack I <span className="accent">build and ship</span> with.
        </>
      }
      intro="From React interfaces to Node.js services, payment integrations and the databases behind them."
    >
      <div className="grid gap-5 lg:grid-cols-6">
        {categories.map((c, i) => {
          const Icon = c.icon;
          return (
            <Reveal key={c.title} delay={(i % 3) * 0.05} className={`card flex flex-col p-6 sm:p-7 ${c.span}`}>
              <div className="flex items-center gap-3 border-b border-line pb-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cobalt-soft text-cobalt">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-[17px] font-bold leading-snug tracking-tight">{c.title}</h3>
              </div>
              <ul className={`mt-5 grid grid-cols-1 gap-2.5 ${c.cols}`}>
                {c.skills.map((s) => (
                  <SkillItem key={s.name} s={s} />
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

function SkillItem({ s }: { s: Skill }) {
  const Fallback = s.fallback;
  const style = s.brand ? ({ '--brand': `#${s.brand.hex}` } as CSSProperties) : undefined;
  return (
    <li
      style={style}
      className="group flex items-center gap-3 rounded-2xl border border-line bg-canvas/60 px-3.5 py-3 transition-colors duration-200 hover:border-line-strong hover:bg-surface"
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center text-slate transition-colors duration-200 group-hover:text-[var(--brand,var(--color-cobalt))]">
        {s.brand ? (
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" role="img" aria-hidden="true">
            <path d={s.brand.path} />
          </svg>
        ) : Fallback ? (
          <Fallback className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
        ) : null}
      </span>
      <span className="text-[15px] font-medium leading-snug text-navy">{s.name}</span>
    </li>
  );
}
