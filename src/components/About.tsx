'use client';

import {motion} from 'framer-motion';
import {useTranslations} from 'next-intl';

const icons = ['⚡', '🔬', '🌐'];

export function About() {
  const t = useTranslations('about');

  const cards = [
    {icon: '⚡', title: t('card1_title'), body: t('card1_body')},
    {icon: '🔬', title: t('card2_title'), body: t('card2_body')},
    {icon: '🌐', title: t('card3_title'), body: t('card3_body')}
  ];

  return (
    <section className="bg-background nex-section">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.6}}
        >
          <div className="nex-label">{t('label')}</div>
          <h2 className="mt-5 font-heading text-3xl sm:text-4xl text-text-primary max-w-3xl leading-tight">
            {t('title')}
          </h2>
        </motion.div>

        <motion.div
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6"
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.6, delay: 0.1}}
        >
          <p className="text-text-secondary leading-relaxed text-[0.9375rem]">{t('body1')}</p>
          <p className="text-text-secondary leading-relaxed text-[0.9375rem]">{t('body2')}</p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              className="nex-glass p-7 flex flex-col gap-4"
              initial={{opacity: 0, y: 28}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{duration: 0.5, delay: 0.1 + i * 0.1}}
            >
              <div
                className="mb-4 inline-flex items-center justify-center w-10 h-10 rounded-lg text-lg"
                style={{
                  background: 'rgba(76,120,255,0.1)',
                  border: '1px solid rgba(76,120,255,0.2)'
                }}
              >
                {c.icon}
              </div>
              <div className="font-heading text-lg text-text-primary">{c.title}</div>
              <div className="mt-2 text-sm text-text-secondary leading-relaxed">{c.body}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
