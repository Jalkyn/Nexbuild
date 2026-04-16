'use client';

import {AnimatePresence, motion} from 'framer-motion';
import {Github} from 'lucide-react';
import {useLocale, useTranslations} from 'next-intl';
import {useMemo, useState} from 'react';
import {projects} from '@/lib/projects';
import type {Project, ProjectCategory} from '@/types';

type Filter = 'all' | ProjectCategory;

const categoryColors: Record<string, string> = {
  ai:       'rgba(76,120,255,0.08)',
  robotics: 'rgba(16,185,129,0.07)',
  web:      'rgba(245,158,11,0.07)',
  data:     'rgba(124,92,252,0.08)'
};
const categoryBorders: Record<string, string> = {
  ai:       'rgba(76,120,255,0.22)',
  robotics: 'rgba(16,185,129,0.22)',
  web:      'rgba(245,158,11,0.22)',
  data:     'rgba(124,92,252,0.22)'
};
const categoryText: Record<string, string> = {
  ai:       '#7fa0ff',
  robotics: '#6ee7b7',
  web:      '#fcd34d',
  data:     '#b09ef8'
};

function ProjectCard({p}: {p: Project}) {
  const locale = useLocale();
  const t = useTranslations('projects');

  const tags = locale === 'fr' ? p.tags_fr : p.tags_en;
  const description = locale === 'fr' ? p.description_fr : p.description_en;

  return (
    <div className="nex-glass p-6 flex flex-col h-full">
      {/* Category badge */}
      <div
        className="self-start mb-4 text-[0.68rem] font-semibold tracking-wide px-2.5 py-0.5 rounded-full"
        style={{
          background: categoryColors[p.category] ?? 'rgba(76,120,255,0.08)',
          border: `1px solid ${categoryBorders[p.category] ?? 'rgba(76,120,255,0.22)'}`,
          color: categoryText[p.category] ?? '#7fa0ff'
        }}
      >
        {p.category.toUpperCase()}
      </div>

      <div className="font-heading text-xl text-text-primary leading-snug">{p.name}</div>
      <div className="mt-3 text-sm text-text-secondary leading-relaxed flex-1">{description}</div>

      {/* Tags */}
      <div className="mt-5 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span key={tag} className="nex-tag">{tag}</span>
        ))}
      </div>

      {/* Links */}
      <div className="mt-6 flex flex-wrap gap-2.5">
        {p.github ? (
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(230,235,255,0.8)'
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(76,120,255,0.5)';
              (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(76,120,255,0.08)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.1)';
              (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.05)';
            }}
          >
            <Github size={14} />
            {t('github_button')}
          </a>
        ) : null}
        {p.huggingface ? (
          <a
            href={p.huggingface}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(230,235,255,0.8)'
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(124,92,252,0.5)';
              (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(124,92,252,0.08)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,255,255,0.1)';
              (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.05)';
            }}
          >
            🤗 {t('huggingface_button')}
          </a>
        ) : null}
      </div>
    </div>
  );
}

export function Projects() {
  const t = useTranslations('projects');
  const [filter, setFilter] = useState<Filter>('all');

  const filters: Array<{id: Filter; label: string}> = [
    {id: 'all',       label: t('filter_all')},
    {id: 'ai',        label: t('filter_ai')},
    {id: 'robotics',  label: t('filter_robotics')},
    {id: 'web',       label: t('filter_web')},
    {id: 'data',      label: t('filter_data')}
  ];

  const filtered = useMemo(() => {
    if (filter === 'all') return projects;
    return projects.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <section id="projects" className="bg-background nex-section">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.6}}
        >
          <div className="nex-label">{t('label')}</div>
        </motion.div>

        <div className="mt-4 flex items-end justify-between gap-6 flex-col sm:flex-row">
          <motion.h2
            className="font-heading text-3xl sm:text-4xl text-text-primary"
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{duration: 0.6, delay: 0.05}}
          >
            {t('title')}
          </motion.h2>

          {/* Filter pills */}
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((f) => {
              const active = f.id === filter;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className="relative rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all duration-200"
                  style={{
                    background: active ? 'rgba(76,120,255,0.14)' : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${active ? 'rgba(76,120,255,0.55)' : 'rgba(255,255,255,0.08)'}`,
                    color: active ? '#7fa0ff' : 'rgba(230,235,255,0.5)'
                  }}
                >
                  {f.label}
                  {active ? (
                    <motion.span
                      layoutId="projects-filter"
                      className="pointer-events-none absolute inset-0 rounded-lg"
                      style={{boxShadow: '0 0 12px rgba(76,120,255,0.3)'}}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{opacity: 0, y: 30, scale: 0.97}}
                animate={{opacity: 1, y: 0, scale: 1}}
                exit={{opacity: 0, y: 20, scale: 0.97}}
                transition={{duration: 0.28}}
              >
                <ProjectCard p={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
