'use client';

import {motion} from 'framer-motion';
import {useLocale, useTranslations} from 'next-intl';
import {Github, Linkedin, Mail} from 'lucide-react';
import Image from 'next/image';
import {team} from '@/lib/team';

export function Team() {
  const t = useTranslations('team');
  const locale = useLocale();

  return (
    <section id="team" className="bg-surface nex-section">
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

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {team.map((m, i) => {
            const role = locale === 'fr' ? m.role_fr : m.role_en;
            const skills = locale === 'fr' ? m.skills_fr : m.skills_en;
            const initials = m.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

            return (
              <motion.div
                key={m.id}
                className="nex-glass overflow-hidden flex flex-col"
                initial={{opacity: 0, y: 28}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{duration: 0.5, delay: i * 0.09}}
              >
                {/* Photo */}
                <div
                  className="relative h-64 overflow-hidden"
                  style={{background: 'linear-gradient(160deg, #111520, #0c0f18)'}}
                >
                  {m.photo ? (
                    <Image
                      src={m.photo}
                      alt={m.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className={m.photoPosition ? 'object-cover' : 'object-contain'}
                      style={m.photoPosition ? {objectPosition: m.photoPosition} : undefined}
                      priority={false}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span
                        className="text-3xl font-bold"
                        style={{color: 'rgba(76,120,255,0.7)'}}
                      >
                        {initials}
                      </span>
                    </div>
                  )}
                  {/* Photo overlay gradient at bottom */}
                  <div
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-16"
                    style={{
                      background:
                        'linear-gradient(to top, var(--color-surface) 0%, transparent 100%)'
                    }}
                  />
                </div>

                {/* Info */}
                <div className="p-5 flex flex-col flex-1">
                  <div className="font-heading text-lg text-text-primary leading-snug">{m.name}</div>
                  <div
                    className="mt-1 text-xs font-semibold tracking-wide"
                    style={{color: 'rgba(76,120,255,0.85)'}}
                  >
                    {role}
                  </div>

                  {/* Skills */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {skills.map((s) => (
                      <span key={s} className="nex-tag">{s}</span>
                    ))}
                  </div>

                  {/* Social links */}
                  <div className="mt-5 pt-4 flex items-center gap-3" style={{borderTop: '1px solid var(--color-border)'}}>
                    {m.github ? (
                      <a
                        href={m.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors"
                        style={{color: 'var(--color-text-muted)'}}
                        onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-accent)')}
                        onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-muted)')}
                        aria-label={`${m.name} GitHub`}
                      >
                        <Github size={16} />
                      </a>
                    ) : null}
                    {m.linkedin ? (
                      <a
                        href={m.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors"
                        style={{color: 'var(--color-text-muted)'}}
                        onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-accent)')}
                        onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-muted)')}
                        aria-label={`${m.name} LinkedIn`}
                      >
                        <Linkedin size={16} />
                      </a>
                    ) : null}
                    {m.email ? (
                      <a
                        href={`mailto:${m.email}`}
                        className="transition-colors"
                        style={{color: 'var(--color-text-muted)'}}
                        onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-accent)')}
                        onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-muted)')}
                        aria-label={`${m.name} email`}
                      >
                        <Mail size={16} />
                      </a>
                    ) : null}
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
