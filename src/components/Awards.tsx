'use client';

import {motion} from 'framer-motion';
import {useLocale, useTranslations} from 'next-intl';
import {awards} from '@/lib/awards';

const placeColors: Record<string, string> = {
  '1er': 'rgb(245,158,11)',
  '1st': 'rgb(245,158,11)',
  '2ème': 'rgb(148,163,184)',
  '2nd': 'rgb(148,163,184)',
  '3ème': 'rgb(180,130,100)',
  '3rd': 'rgb(180,130,100)'
};

function getPlaceColor(place: string) {
  for (const [key, color] of Object.entries(placeColors)) {
    if (place.toLowerCase().includes(key.toLowerCase())) return color;
  }
  return 'rgb(76,120,255)';
}

export function Awards() {
  const t = useTranslations('awards');
  const locale = useLocale();

  return (
    <section className="bg-surface nex-section">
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

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
          {awards.map((a, i) => {
            const title = locale === 'fr' ? a.title_fr : a.title_en;
            const place = locale === 'fr' ? a.place_fr : a.place_en;
            const event = locale === 'fr' ? a.event_fr : a.event_en;
            const placeColor = getPlaceColor(place);

            return (
              <motion.div
                key={`${a.title_en}-${a.year}`}
                className="nex-glass p-6"
                initial={{opacity: 0, y: 28}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{duration: 0.5, delay: i * 0.08}}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    {/* Trophy icon */}
                    <div className="nex-award-badge flex-shrink-0">🏆</div>

                    <div className="min-w-0">
                      <div className="font-heading text-base text-text-primary leading-snug">{title}</div>

                      {/* Place badge */}
                      <div
                        className="mt-2 inline-flex items-center text-xs font-semibold px-2.5 py-0.5 rounded-full"
                        style={{
                          background: `rgba(${placeColor.match(/\d+/g)?.join(',')}, 0.1)` ,
                          border: `1px solid rgba(${placeColor.match(/\d+/g)?.join(',')}, 0.3)`,
                          color: placeColor
                        }}
                      >
                        {place}
                      </div>

                      {event ? (
                        <div
                          className="mt-2 text-xs leading-relaxed"
                          style={{color: 'var(--color-text-muted)'}}
                        >
                          {event}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  {/* Year */}
                  <div
                    className="flex-shrink-0 text-xs font-mono font-semibold px-2.5 py-1 rounded-md"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: 'var(--color-text-secondary)'
                    }}
                  >
                    {a.year}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
