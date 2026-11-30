import { useState } from 'react';
import type { Project } from '../data/profile';

/**
 * Project preview.
 * Live sites → browser frame showing a REAL screenshot of the site:
 *   1. local file (project.image in /public/projects) if you add one — recommended
 *   2. otherwise a live screenshot generated from the real URL (WordPress mShots)
 *   3. otherwise a branded typographic card
 * Non-public work → abstract, non-confidential diagram of the system shape.
 */
export default function ProjectVisual({ project }: { project: Project }) {
  if (project.live) return <BrowserFrame project={project} />;
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface">
      <div aria-hidden="true" className="grid-bg absolute inset-0 opacity-70" />
      <Diagram id={project.id} />
    </div>
  );
}

const mshots = (url: string) => `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1440&h=900`;

function BrowserFrame({ project }: { project: Project }) {
  const sources = [project.image, project.live ? mshots(project.live) : undefined].filter(Boolean) as string[];
  const [idx, setIdx] = useState(0);
  const [ready, setReady] = useState(false);
  const [retried, setRetried] = useState(false);
  const src = sources[idx];

  // mShots may return a small "generating" placeholder first — the onLoad handler retries once.
  const next = () => {
    setReady(false);
    setIdx((i) => i + 1);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
      <div className="flex h-10 items-center gap-2 border-b border-line bg-mist px-4">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b5f]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex-1 truncate rounded-full bg-surface px-3 py-1 text-center font-mono text-xs text-soft">
          {project.liveLabel}
        </span>
      </div>
      <div className="relative aspect-[16/10] bg-mist">
        {src && (
          <img
            key={`${src}-${retried}`}
            src={retried && !src.startsWith('/') ? `${src}&r=1` : src}
            alt={`Screenshot of the ${project.name} website homepage`}
            loading="lazy"
            decoding="async"
            onLoad={(e) => {
              const img = e.currentTarget;
              if (img.naturalWidth >= 800) return setReady(true);
              if (!retried && !src.startsWith('/')) setTimeout(() => setRetried(true), 3500);
              else next();
            }}
            onError={next}
            className={`absolute inset-0 h-full w-full object-cover object-top transition-[opacity,transform] duration-700 group-hover:scale-[1.02] ${
              ready ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
        {!ready && <Fallback project={project} />}
      </div>
    </div>
  );
}

function Fallback({ project }: { project: Project }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-sand to-mist p-6 sm:p-10">
      <span className="eyebrow">Live website</span>
      <div>
        <p className="font-display text-5xl font-extrabold tracking-[-0.04em] text-navy sm:text-7xl">{project.short}</p>
        <p className="mt-2 text-[15px] font-medium text-slate">{project.name}</p>
      </div>
      <span className="font-mono text-sm text-cobalt">https://{project.liveLabel}</span>
    </div>
  );
}

const node = 'fill-white stroke-[#0e1b3d]/20';
const hot = 'fill-[#e9eefe] stroke-[#2f55f0]';
const lbl = 'fill-[#45506b] font-mono text-[11px] font-medium';
const hotLbl = 'fill-[#1f3fc4] font-mono text-[11px] font-semibold';
const wire = 'stroke-[#2f55f0]/60';

function Diagram({ id }: { id: string }) {
  if (id === 'simigo') {
    return (
      <svg viewBox="0 0 480 300" className="relative h-full w-full" role="img" aria-label="Diagram: client requests pass through a middleware API to vendor services and databases">
        <text x="240" y="44" textAnchor="middle" className="fill-[#747d93] font-mono text-[11px]">request → validate → transform → forward → persist</text>
        <g strokeWidth="1.5" fill="none">
          <path d="M118 150 H178 M302 150 H362" className={wire} strokeDasharray="4 5" />
          <path d="M215 186 V222 M265 186 V222" className={wire} strokeDasharray="4 5" />
        </g>
        <rect x="30" y="124" width="88" height="52" rx="12" className={node} strokeWidth="1.5" />
        <rect x="178" y="112" width="124" height="74" rx="16" className={hot} strokeWidth="1.5" />
        <rect x="362" y="124" width="88" height="52" rx="12" className={node} strokeWidth="1.5" />
        <rect x="180" y="222" width="70" height="40" rx="10" className={node} strokeWidth="1.5" />
        <rect x="256" y="222" width="70" height="40" rx="10" className={node} strokeWidth="1.5" />
        <text x="74" y="154" textAnchor="middle" className={lbl}>Client</text>
        <text x="240" y="145" textAnchor="middle" className={hotLbl}>Middleware</text>
        <text x="240" y="162" textAnchor="middle" className={lbl}>REST · TypeScript</text>
        <text x="406" y="154" textAnchor="middle" className={lbl}>Vendors</text>
        <text x="215" y="246" textAnchor="middle" className={lbl}>MySQL</text>
        <text x="291" y="246" textAnchor="middle" className={lbl}>MongoDB</text>
      </svg>
    );
  }
  if (id === 'metapyra') {
    const pts: [number, number, string][] = [
      [120, 90, 'User'], [360, 90, 'User'], [120, 220, 'User'], [360, 220, 'User'], [240, 50, 'Video'], [240, 260, 'API'],
    ];
    return (
      <svg viewBox="0 0 480 300" className="relative h-full w-full" role="img" aria-label="Diagram: users connected in real time through a central socket server with video and API">
        {pts.map(([x, y], i) => (
          <line key={i} x1={240} y1={155} x2={x} y2={y} className={wire} strokeWidth="1.5" strokeDasharray="3 5" />
        ))}
        {pts.map(([x, y, t], i) => (
          <g key={`n${i}`}>
            <circle cx={x} cy={y} r="22" className={node} strokeWidth="1.5" />
            <text x={x} y={y + 4} textAnchor="middle" className={lbl}>{t}</text>
          </g>
        ))}
        <circle cx="240" cy="155" r="38" className={hot} strokeWidth="1.5" />
        <text x="240" y="152" textAnchor="middle" className={hotLbl}>Socket.io</text>
        <text x="240" y="168" textAnchor="middle" className={lbl}>real-time</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 480 300" className="relative h-full w-full" role="img" aria-label="Diagram: B2B EDI transactions flowing between trading partners through a monitored gateway">
      {['850', '855', '856', '810'].map((t, i) => (
        <g key={t}>
          <rect x={58 + i * 96} y="62" width="76" height="28" rx="14" className="fill-white stroke-[#0e1b3d]/15" />
          <text x={96 + i * 96} y="80" textAnchor="middle" className={lbl}>EDI {t}</text>
        </g>
      ))}
      {[40, 180, 320].map((x, i) => (
        <g key={x}>
          <rect x={x} y="128" width="120" height="56" rx="14" className={i === 1 ? hot : node} strokeWidth="1.5" />
          <text x={x + 60} y="161" textAnchor="middle" className={i === 1 ? hotLbl : lbl}>{['Partner', 'Gateway', 'ERP'][i]}</text>
        </g>
      ))}
      <path d="M160 156 H180 M300 156 H320" className={wire} strokeWidth="2" />
      <text x="240" y="232" textAnchor="middle" className="fill-[#747d93] font-mono text-[11px]">monitor · trace · resolve</text>
    </svg>
  );
}
