import type * as React from 'react';

type Variant = 'primary' | 'outline' | 'ghost';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  primary: 'nex-btn-primary',
  outline: 'nex-btn-ghost',
  ghost:
    'bg-transparent hover:bg-white/5 text-text-secondary hover:text-text-primary'
};

export function Button({variant = 'primary', className = '', ...props}: Props) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}
