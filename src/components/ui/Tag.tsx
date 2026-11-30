type Tone = 'default' | 'accent' | 'dark';

export default function Tag({ children, tone = 'default' }: { children: string; tone?: Tone }) {
  const base = 'inline-flex items-center rounded-full px-3 py-1.5 text-[13px] font-medium leading-none';
  const toneCls =
    tone === 'accent' ? 'bg-cobalt-soft text-cobalt-deep' : tone === 'dark' ? 'bg-white/10 text-white/85' : 'bg-mist text-slate';
  return <span className={`${base} ${toneCls}`}>{children}</span>;
}
