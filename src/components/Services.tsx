'use client';

import React from 'react';
import {motion} from 'framer-motion';
import {useTranslations} from 'next-intl';

type ServiceCard = {
  key:        string;
  title:      string;
  body:       string;
  icon:       string;
  accent:     string;   // vivid CSS color
  glow:       string;   // rgba glow
  gradient:   string;   // card bg gradient
};

export function Services() {
  const t = useTranslations('services');

  const cards: ServiceCard[] = [
    {
      key:      'ai',
      title:    t('ai_title'),
      body:     t('ai_desc'),
      icon:     '🧠',
      accent:   '#4c78ff',
      glow:     'rgba(76,120,255,0.18)',
      gradient: 'linear-gradient(135deg, rgba(76,120,255,0.09) 0%, rgba(76,120,255,0.02) 100%)'
    },
    {
      key:      'robotics',
      title:    t('robotics_title'),
      body:     t('robotics_desc'),
      icon:     '🤖',
      accent:   '#06b6d4',
      glow:     'rgba(6,182,212,0.18)',
      gradient: 'linear-gradient(135deg, rgba(6,182,212,0.09) 0%, rgba(6,182,212,0.02) 100%)'
    },
    {
      key:      'web',
      title:    t('web_title'),
      body:     t('web_desc'),
      icon:     '💻',
      accent:   '#a855f7',
      glow:     'rgba(168,85,247,0.18)',
      gradient: 'linear-gradient(135deg, rgba(168,85,247,0.09) 0%, rgba(168,85,247,0.02) 100%)'
    },
    {
      key:      'data',
      title:    t('data_title'),
      body:     t('data_desc'),
      icon:     '📊',
      accent:   '#f59e0b',
      glow:     'rgba(245,158,11,0.18)',
      gradient: 'linear-gradient(135deg, rgba(245,158,11,0.09) 0%, rgba(245,158,11,0.02) 100%)'
    }
  ];

  return (
    <section id="services" className="bg-surface nex-section">
      {/* Ambient mesh for this section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(700px circle at 80% 20%, rgba(76,120,255,0.06), transparent 60%),' +
            'radial-gradient(600px circle at 20% 90%, rgba(124,92,252,0.06), transparent 55%)'
        }}
      />

      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28 relative">
        <motion.div
          initial={{opacity: 0, y: 22}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.6}}
        >
          <div className="nex-label">{t('label')}</div>
          <h2 className="mt-5 font-heading text-3xl sm:text-4xl text-text-primary">{t('title')}</h2>
        </motion.div>

        {/* Bento grid — 2 cols, large cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {cards.map((c, i) => (
            <motion.div
              key={c.key}
              initial={{opacity: 0, y: 30}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{duration: 0.5, delay: i * 0.1}}
              className="nex-glass nex-flow-border group flex flex-col gap-5 p-7"
              style={{'--tw-ring-shadow': `0 0 0 0 ${c.glow}`} as React.CSSProperties}
            >
              {/* Icon + accent line */}
              <div className="flex items-center justify-between">
                <div
                  className="flex items-center justify-center w-12 h-12 rounded-xl text-2xl"
                  style={{background: c.gradient, border: `1px solid ${c.glow}`}}
                >
                  {c.icon}
                </div>
                {/* Subtle glowing dot in accent color */}
                <div
                  className="w-2 h-2 rounded-full opacity-60"
                  style={{
                    background: c.accent,
                    boxShadow: `0 0 12px ${c.accent}`
                  }}
                />
              </div>

              <div>
                <div
                  className="font-heading text-xl"
                  style={{color: '#e6ebff'}}
                >
                  {c.title}
                </div>
                <div className="mt-2.5 text-sm text-text-secondary leading-relaxed">{c.body}</div>
              </div>

              {/* Animated bottom accent line in card's color */}
              <div className="mt-auto pt-1">
                <div
                  className="h-[2px] rounded-full w-0 group-hover:w-14 transition-all duration-500"
                  style={{background: `linear-gradient(90deg, ${c.accent}, transparent)`}}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
