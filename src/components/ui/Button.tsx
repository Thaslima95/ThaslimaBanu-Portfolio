import type { AnchorHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'light';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  icon?: ReactNode;
  external?: boolean;
};

const styles: Record<Variant, string> = {
  primary:
    'bg-cobalt text-white shadow-[0_8px_20px_-8px_rgb(47_85_240/0.6)] hover:bg-cobalt-deep hover:shadow-[0_12px_28px_-10px_rgb(47_85_240/0.7)]',
  secondary: 'bg-navy text-white hover:bg-navy-2',
  ghost: 'border border-line-strong bg-surface text-navy hover:border-navy/40',
  light: 'bg-white text-navy hover:bg-cobalt-soft',
};

export default function Button({ variant = 'primary', icon, external, className = '', children, ...rest }: Props) {
  const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <a
      {...ext}
      {...rest}
      className={`group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${styles[variant]} ${className}`}
    >
      {children}
      {icon && (
        <span className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true">
          {icon}
        </span>
      )}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
