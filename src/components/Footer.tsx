import { ArrowUp } from 'lucide-react';
import { navLinks, profile } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './ui/Icons';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="container-x flex flex-col gap-8 py-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy font-display text-sm font-extrabold text-white">TB</span>
          <div>
            <p className="font-display font-bold text-navy">{profile.name}</p>
            <p className="text-sm text-soft">React.js Developer · Full Stack Developer · © {new Date().getFullYear()}</p>
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] text-slate">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-cobalt">{l.label}</a>
              </li>
            ))}
            <li className="flex items-center gap-2">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" className="flex h-9 w-9 items-center justify-center rounded-full border border-line hover:border-cobalt hover:text-cobalt">
                <GitHubIcon />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className="flex h-9 w-9 items-center justify-center rounded-full border border-line hover:border-cobalt hover:text-cobalt">
                <LinkedInIcon />
              </a>
            </li>
            <li>
              <a href="#top" className="inline-flex items-center gap-1.5 font-semibold text-navy transition-colors hover:text-cobalt">
                Back to top <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
