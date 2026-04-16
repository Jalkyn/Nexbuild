'use client';

import {useTranslations} from 'next-intl';
import {useEffect, useRef, useState} from 'react';

/* ─── Count-up hook ─────────────────────────────────────────── */
function useCountUp(target: number, duration = 1800) {
  const [count, setCount] = useState(0);
  const started = useRef(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const t0 = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - t0) / duration, 1);
            setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      {threshold: 0.5}
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return {count, ref};
}

function Stat({value, suffix = '', label}: {value: number; suffix?: string; label: string}) {
  const {count, ref} = useCountUp(value);
  return (
    <div ref={ref}>
      <div
        className="font-heading text-4xl sm:text-5xl font-bold tracking-tight"
        style={{
          background: 'linear-gradient(120deg, #ffffff 0%, #aac0ff 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}
      >
        {count}{suffix}
      </div>
      <div className="mt-1.5 text-xs font-semibold tracking-widest uppercase" style={{color: 'rgba(160,185,255,0.6)'}}>{label}</div>
    </div>
  );
}

export function Hero() {
  const t = useTranslations('hero');

  return (
    <section
      id="hero"
      className="relative overflow-hidden min-h-screen flex flex-col justify-center"
      style={{background: 'linear-gradient(155deg, #07080d 0%, #080c17 60%, #06080f 100%)'}}
    >
      {/* ── Ambient orbs ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* Large primary blue orb — top-left */}
        <div
          className="nex-float-1 absolute rounded-full"
          style={{
            top: '-15%', left: '-10%',
            width: '70vw', height: '70vw',
            maxWidth: '800px', maxHeight: '800px',
            background: 'radial-gradient(circle, rgba(76,120,255,0.22) 0%, rgba(76,120,255,0.08) 40%, transparent 70%)',
            filter: 'blur(1px)'
          }}
        />
        {/* Violet orb — bottom-right */}
        <div
          className="nex-float-2 absolute rounded-full"
          style={{
            bottom: '-20%', right: '-12%',
            width: '65vw', height: '65vw',
            maxWidth: '750px', maxHeight: '750px',
            background: 'radial-gradient(circle, rgba(124,92,252,0.18) 0%, rgba(124,92,252,0.06) 45%, transparent 70%)',
            filter: 'blur(1px)'
          }}
        />
        {/* Accent centre glow */}
        <div
          className="nex-ambient absolute"
          style={{
            top: '25%', left: '30%',
            width: '50vw', height: '50vw',
            maxWidth: '600px', maxHeight: '600px',
            background: 'radial-gradient(circle, rgba(76,120,255,0.07) 0%, transparent 65%)'
          }}
        />
        {/* Small bright orb — right-center */}
        <div
          className="nex-float-3 absolute rounded-full"
          style={{
            top: '35%', right: '8%',
            width: '220px', height: '220px',
            background: 'radial-gradient(circle, rgba(124,92,252,0.28) 0%, transparent 65%)',
            filter: 'blur(2px)'
          }}
        />
        {/* Dot grid */}
        <div className="nex-dots absolute inset-0" />

        {/* Gradient grid lines for depth */}
        <svg
          aria-hidden
          className="absolute inset-0 w-full h-full opacity-[0.06]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(76,120,255,1)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Top accent line */}
      <div
        aria-hidden
        className="absolute top-0 inset-x-0 h-px"
        style={{background: 'linear-gradient(90deg, transparent, rgba(76,120,255,0.6) 40%, rgba(124,92,252,0.5) 60%, transparent)'}}
      />

      <div className="mx-auto max-w-6xl px-6 pt-28 pb-24 sm:pt-36 sm:pb-32 relative">
        {/* Eyebrow badge */}
        <div
          className="inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-semibold"
          style={{
            background: 'rgba(76,120,255,0.1)',
            border: '1px solid rgba(76,120,255,0.28)',
            color: '#7fa0ff',
            backdropFilter: 'blur(8px)'
          }}
        >
          <span className="nex-dot" style={{width: '6px', height: '6px'}} />
          {t('label')}
        </div>

        {/* Main headline */}
        <h1 className="mt-7 font-heading leading-[1.0] tracking-tight">
          <span
            className="block text-5xl sm:text-7xl lg:text-8xl"
            style={{color: '#e6ebff'}}
          >
            {t('headline1')}
          </span>
          <span
            className="block text-5xl sm:text-7xl lg:text-8xl mt-1"
            style={{
              background: 'linear-gradient(115deg, #e6ebff 0%, #8ab0ff 40%, #7c5cfc 85%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            {t('headline2')}
          </span>
        </h1>

        <p
          className="mt-7 max-w-xl leading-relaxed text-base sm:text-lg"
          style={{color: 'rgba(160,185,255,0.65)'}}
        >
          {t('body')}
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row gap-3">
          <a href="#projects" className="nex-btn-primary">
            {t('cta_primary')}
          </a>
          <a href="#contact" className="nex-btn-ghost">
            {t('cta_secondary')}
          </a>
        </div>

        {/* Stats — horizontal rule then 4 numbers */}
        <div
          className="mt-16 pt-12"
          style={{borderTop: '1px solid rgba(76,120,255,0.12)'}}
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            <Stat value={20}  suffix="+"  label={t('stats.projects')} />
            <Stat value={6}   suffix=""   label={t('stats.awards')} />
            <Stat value={9}   suffix=""   label={t('stats.clients')} />
            <Stat value={30}  suffix="+"  label={t('stats.technologies')} />
          </div>
        </div>
      </div>

      {/* Bottom fade to next section */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-32"
        style={{background: 'linear-gradient(to bottom, transparent, var(--color-background))'}}
      />
    </section>
  );
}
