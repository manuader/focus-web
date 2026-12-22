'use client';

import { useEffect, useRef, useState } from 'react';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { useTranslate } from '@/hooks/useTranslate';
import { COPY, PROCESS } from '@/lib/content';
import styles from './proceso.module.css';

type Step = (typeof PROCESS)[number]['id'];
const copy = COPY.proceso;

function Example({ step }: { step: (typeof PROCESS)[number] }) {
  const { t, lang } = useTranslate();
  const userPaused = useRef(false);
  const video = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<'play' | 'pause' | 'replay' | 'retry'>('play');
  const base = `/assets/proceso/cinetic/short-${step.id}-${lang}`;

  useEffect(() => {
    const clip = video.current;
    if (!clip || typeof IntersectionObserver === 'undefined') return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        clip.pause();
      } else if (entry.intersectionRatio >= 0.55 && !reduce.matches && !userPaused.current && !clip.ended && clip.paused) {
        clip.play().catch(() => { /* The play button stays available. */ });
      }
    }, { threshold: [0, 0.55], rootMargin: '-72px 0px 0px' });
    observer.observe(clip);
    return () => {
      observer.disconnect();
      clip.pause();
    };
  }, []);

  function toggle() {
    const clip = video.current;
    if (!clip) return;
    if (state === 'retry') clip.load();
    if (clip.paused || clip.ended) {
      userPaused.current = false;
      clip.play().catch(() => setState('retry'));
    } else {
      userPaused.current = true;
      clip.pause();
    }
  }

  return (
    <figure className={styles.example}>
      <button type="button" className={styles.player} onClick={toggle}
        aria-label={t(copy[state]) + ' · ' + t(step.name)}>
        <video ref={video} className={styles.clip} muted playsInline preload="none"
          poster={base + '.jpg'} src={base + '.mp4'} aria-hidden="true"
          onPlaying={() => setState('pause')}
          onPause={(e) => setState(e.currentTarget.ended ? 'replay' : 'play')}
          onEnded={() => setState('replay')}
          onError={() => setState('retry')}
          onTimeUpdate={({ currentTarget: clip }) => {
            clip.parentElement?.style.setProperty('--progress', String(clip.currentTime / clip.duration || 0));
          }} />
        <span className={styles.toolbar}>
          <span>{t(step.caption)} · 5 s</span>
          <span className={styles.action}>
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" fill="currentColor">
              {state === 'pause' ? <path d="M4 3h4v14H4zM12 3h4v14h-4z" /> :
               state === 'play' ? <path d="M4 2l14 8-14 8z" /> :
               <path d="M3 8a7 7 0 1 1 0 5M3 2v6h6" stroke="currentColor" strokeWidth="2" fill="none" />}
            </svg>
            {t(copy[state])}
          </span>
        </span>
      </button>
      <figcaption className={state === 'retry' ? styles.fallback : styles.accessible}>
        {t(step.detail)}
      </figcaption>
    </figure>
  );
}

export function Proceso() {
  const { t, lang } = useTranslate();
  const [active, setActive] = useState<Step>('research');

  function select(step: Step, button: HTMLButtonElement) {
    if (step === active) return;
    setActive(step);
    // Keep both the selected title and the new film clear of the fixed nav.
    requestAnimationFrame(() => {
      const panel = document.getElementById('proceso-' + step);
      const film = panel?.querySelector('figure')?.getBoundingClientRect();
      if (!film) return;
      const title = button.getBoundingClientRect();
      const top = Math.min(title.top, film.top) - 84;
      const bottom = Math.max(title.bottom, film.bottom) + 12 - window.innerHeight;
      const delta = top < 0 ? top : Math.min(top, Math.max(0, bottom));
      if (delta) window.scrollBy({ top: delta, behavior: 'instant' });
    });
  }

  return (
    <section id="proceso" aria-labelledby="proceso-title" className={styles.section}>
      <div className={styles.inner}>
        <Reveal>
          <Eyebrow section line="var(--focus-magenta)" color="var(--focus-gray-700)">
            {t(copy.eyebrow)}
          </Eyebrow>
          <h2 className={styles.title} id="proceso-title">{t(copy.title)}</h2>
        </Reveal>
        <div className={styles.steps}>
          {PROCESS.map((step, i) => {
            const open = step.id === active;
            const id = `proceso-${step.id}`;
            return (
              <div key={step.id} className={styles.item}>
                <h3>
                  <button type="button" className={styles.button} onClick={(e) => select(step.id, e.currentTarget)}
                    aria-describedby={id + '-description'} aria-expanded={open} aria-disabled={open} aria-controls={id}>
                    <span aria-hidden="true">0{i + 1}</span>
                    {t(step.name)}
                    <span aria-hidden="true">{open ? '' : '+'}</span>
                  </button>
                </h3>
                <p className={styles.description} id={id + '-description'}>{t(step.desc)}</p>
                <div hidden={!open} id={id}>
                  {open && <Example key={lang} step={step} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
