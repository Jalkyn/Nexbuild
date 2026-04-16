'use client';

import React from 'react';
import {motion} from 'framer-motion';
import {useTranslations} from 'next-intl';
import {useState, type FormEvent} from 'react';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function Contact() {
  const t = useTranslations('contact');
  const tf = useTranslations('contact.form');

  const [status, setStatus] = useState<Status>('idle');
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');

  function validate(): string | null {
    if (name.trim().length < 2)    return tf('error_name');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return tf('error_email');
    if (message.trim().length < 10) return tf('error_message');
    return null;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;
    const err = validate();
    if (err) { setFieldError(err); return; }
    setFieldError(null);
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name: name.trim(), email: email.trim(), message: message.trim(), website})
      });
      const data: unknown = await res.json().catch(() => ({}));
      const ok =
        res.ok &&
        typeof data === 'object' && data !== null &&
        'ok' in data && (data as {ok?: unknown}).ok === true;
      if (ok) {
        setStatus('success');
        setName(''); setEmail(''); setMessage(''); setWebsite('');
        return;
      }
      setStatus('error');
    } catch {
      setStatus('error');
    }
  }

  const inputStyle = {
    width: '100%',
    borderRadius: '0.5rem',
    border: '1px solid var(--color-border)',
    background: 'var(--color-surface-raised)',
    color: 'var(--color-text-primary)',
    fontSize: '0.875rem',
    padding: '0.625rem 0.875rem',
    outline: 'none',
    transition: 'border-color 0.25s ease, box-shadow 0.25s ease'
  } as React.CSSProperties;

  const labelStyle = {color: 'rgba(230,235,255,0.7)', fontSize: '0.8125rem', fontWeight: 500};

  return (
    <section id="contact" className="bg-background nex-section">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{duration: 0.6}}
        >
          <div className="nex-label">{t('location')}</div>
          <h2 className="mt-5 font-heading text-3xl sm:text-4xl text-text-primary">{t('title')}</h2>
          <p className="mt-4 text-text-secondary max-w-2xl text-[0.9375rem]">{t('body')}</p>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            className="nex-glass p-7"
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{duration: 0.5, delay: 0.1}}
          >
            <div className="grid gap-5">
              {/* Name */}
              <label className="grid gap-2">
                <span style={labelStyle}>{tf('name_label')}</span>
                <input
                  className="nex-input"
                  name="name"
                  autoComplete="name"
                  placeholder={tf('name_placeholder')}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>

              {/* Email */}
              <label className="grid gap-2">
                <span style={labelStyle}>{tf('email_label')}</span>
                <input
                  className="nex-input"
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder={tf('email_placeholder')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>

              {/* Message */}
              <label className="grid gap-2">
                <span style={labelStyle}>{tf('message_label')}</span>
                <textarea
                  className="nex-input"
                  style={{...inputStyle, minHeight: '140px', padding: '0.75rem 0.875rem', resize: 'vertical'}}
                  name="message"
                  placeholder={tf('message_placeholder')}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </label>

              {/* Honeypot */}
              <div className="hidden">
                <input
                  name="website"
                  autoComplete="off"
                  tabIndex={-1}
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {/* Error */}
              {fieldError ? (
                <p
                  className="text-sm rounded-lg px-4 py-3"
                  role="alert"
                  style={{
                    background: 'rgba(239,68,68,0.08)',
                    border: '1px solid rgba(239,68,68,0.2)',
                    color: 'rgba(252,165,165,0.9)'
                  }}
                >
                  {fieldError}
                </p>
              ) : null}

              {/* Submit */}
              <div className="flex items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="nex-btn-primary disabled:opacity-50 disabled:pointer-events-none"
                >
                  {status === 'sending' ? tf('sending') : t('button')}
                </button>

                <div className="text-sm" aria-live="polite">
                  {status === 'success' ? (
                    <span style={{color: 'rgb(110,231,183)'}}>{tf('success')}</span>
                  ) : null}
                  {status === 'error' ? (
                    <span style={{color: 'rgb(252,165,165)'}}>{tf('error')}</span>
                  ) : null}
                </div>
              </div>
            </div>
          </motion.form>

          {/* Info card */}
          <motion.div
            className="nex-card p-7 flex flex-col gap-6"
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{duration: 0.5, delay: 0.18}}
          >
            <div>
              <div className="nex-dot mb-3" />
              <div className="font-heading text-lg text-text-primary">Ben Guerir, Maroc</div>
              <div className="mt-1 text-sm text-text-secondary">UM6P — Mohammed VI Polytechnic University</div>
            </div>

            {/* Gradient separator */}
            <div
              style={{
                height: '1px',
                background: 'linear-gradient(90deg, rgba(76,120,255,0.4), rgba(124,92,252,0.2), transparent)'
              }}
            />

            <div className="text-sm text-text-secondary leading-relaxed">
              {t('body')}
            </div>

            {/* Social links */}
            <div className="mt-auto flex gap-3">
              {[
                {href: 'https://github.com', label: 'GitHub'},
                {href: 'https://linkedin.com', label: 'LinkedIn'}
              ].map(({href, label}) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs px-3 py-1.5 rounded-lg transition-all"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: 'rgba(230,235,255,0.5)'
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.borderColor = 'rgba(76,120,255,0.4)';
                    el.style.color = '#7fa0ff';
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.borderColor = 'rgba(255,255,255,0.08)';
                    el.style.color = 'rgba(230,235,255,0.5)';
                  }}
                >
                  {label}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
