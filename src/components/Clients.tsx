'use client';

import Image from 'next/image';
import {motion} from 'framer-motion';
import {useLocale, useTranslations} from 'next-intl';
import {useMemo, useState} from 'react';
import {clients} from '@/lib/clients';
import {Marquee} from '@/components/ui/Marquee';

export function Clients() {
  const t = useTranslations('clients');
  const locale = useLocale();
  const [paused, setPaused] = useState(false);

  const items = useMemo(() => {
    return clients.map((c) => {
      const name = locale === 'fr' ? c.name_fr : c.name;
      const isSvg = c.logo.toLowerCase().endsWith('.svg');

      return (
        <div
          key={c.name}
          className="group w-52 rounded-2xl px-6 py-5 flex flex-col items-center justify-center gap-3 transition-all duration-300 cursor-default mx-2"
          style={{
            background: 'rgba(255,255,255,0.97)',
            border: '1px solid rgba(255,255,255,0.85)',
            boxShadow: '0 0 0 1px rgba(76,120,255,0)',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLDivElement;
            el.style.boxShadow = '0 0 0 2px rgba(76,120,255,0.4), 0 8px 32px rgba(76,120,255,0.15)';
            el.style.transform = 'translateY(-3px)';
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLDivElement;
            el.style.boxShadow = '0 0 0 1px rgba(76,120,255,0)';
            el.style.transform = 'translateY(0)';
          }}
        >
          {/* Logo in natural colors on white card */}
          <div className="relative h-10 w-34 flex items-center justify-center">
            <Image
              src={c.logo}
              alt={name}
              width={128}
              height={40}
              className="object-contain max-h-10 w-auto"
              sizes="128px"
              unoptimized={isSvg}
            />
          </div>
          <div
            className="text-[11px] font-medium text-center leading-snug"
            style={{color: '#374155'}}
          >
            {name}
          </div>
        </div>
      );
    });
  }, [locale]);

  return (
    <section className="bg-background nex-section">
      {/* Top separator */}
      <div className="nex-sep" />

      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.6}}
        >
          <div className="nex-label">{t('label')}</div>
          <h2 className="mt-5 font-heading text-3xl sm:text-4xl text-text-primary">{t('title')}</h2>
        </motion.div>

        <div
          className="mt-12 space-y-5"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {([
            {direction: 'left',  speed: 25},
            {direction: 'right', speed: 25}
          ] as const).map(({direction, speed}) => (
            <div key={direction} className="relative">
              {/* Side fade masks */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
                style={{background: 'linear-gradient(to right, var(--color-background), transparent)'}}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10"
                style={{background: 'linear-gradient(to left, var(--color-background), transparent)'}}
              />
              <Marquee items={items} direction={direction} speed={speed} paused={paused} />
            </div>
          ))}
        </div>
      </div>

      <div className="nex-sep" />
    </section>
  );
}
