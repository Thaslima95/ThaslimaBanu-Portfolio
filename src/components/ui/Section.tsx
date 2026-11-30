import type { ReactNode } from 'react';
import Reveal from './Reveal';

type Tone = 'canvas' | 'sand' | 'white';

type Props = {
  id: string;
  number: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  tone?: Tone;
  className?: string;
};

const toneCls: Record<Tone, string> = {
  canvas: 'bg-canvas',
  sand: 'bg-sand',
  white: 'bg-surface',
};

/** Section shell: numbered eyebrow + display title (left), intro (right). */
export default function Section({ id, number, label, title, intro, children, tone = 'canvas', className = '' }: Props) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={`py-20 sm:py-28 ${toneCls[tone]} ${className}`}>
      <div className="container-x">
        <Reveal className="mb-12 grid items-end gap-6 sm:mb-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow inline-flex items-center gap-3">
              <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-cobalt px-2 text-[11px] text-white">{number}</span>
              {label}
            </p>
            <h2 id={headingId} className="mt-5 text-h2 font-bold tracking-[-0.035em] text-balance">
              {title}
            </h2>
          </div>
          {intro && (
            <p className="text-lg leading-relaxed text-slate text-pretty lg:col-span-5 lg:pb-2">{intro}</p>
          )}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
