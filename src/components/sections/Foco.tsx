'use client';

import { useEffect, useRef } from 'react';
import { usePointer } from '@/context/PointerContext';
import { watchVisibility } from '@/lib/visibility';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import { useWindowScroll } from '@/hooks/useWindowScroll';
import { useTranslate } from '@/hooks/useTranslate';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { COPY, UMBRAL_FILM } from '@/lib/content';
import styles from './foco.module.css';

const copy = COPY.foco;
function ramp(p: number, start: number, end: number) {
  const x = Math.max(0, Math.min(1, (p - start) / (end - start)));
  return x * x * (3 - 2 * x);
}

export function Foco() {
  const { t } = useTranslate();
  const { enabled, virtual, subscribe, suppressCursor } = usePointer();
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const progress = useRef(0);
  const running = useRef(false);

  // Progress follows the document in both directions. Never lock wheel or touch.
  useWindowScroll(() => {
    const root = section.current;
    const el = stage.current;
    const movie = film.current;
    if (!root || !el || !movie) return;
    const rect = root.getBoundingClientRect();
    const travel = rect.height - el.offsetHeight;
    const p = travel > 0 ? Math.max(0, Math.min(1, -rect.top / travel)) : 0;
    progress.current = p;
    const play = !reduce && p > .04 && p < .86;
    if (running.current !== play) {
      running.current = play;
      if (play) movie.play().catch(() => { /* The poster preserves the reveal. */ });
      else movie.pause();
    }
    if (rect.bottom < 0 || rect.top > innerHeight) return;
    const fade = ramp(p, .125, .238);
    const open = ramp(p, .165, .455);
    const close = ramp(p, .59, .79);
    const finish = ramp(p, .65, .82);
    const style = el.style;
    style.setProperty('--first', String(1 - fade));
    style.setProperty('--gate', String(ramp(p, .145, .19) * (1 - close)));
    style.setProperty('--sides', (1 - open) * 49.65 + '%');
    style.setProperty('--ends', (1 - open) * 18 + '%');
    style.setProperty('--caption', String(ramp(p, .255, .36) * (1 - ramp(p, .55, .645))));
    style.setProperty('--zoom', String(1.18 - .18 * open + .17 * close));
    style.setProperty('--finish', String(finish));
    style.setProperty('--body', String(ramp(p, .735, .89)));
  });

  useEffect(() => {
    const el = stage.current;
    const movie = film.current;
    if (!enabled || reduce || !el || !movie) {
      movie?.pause();
      running.current = false;
      return;
    }
    const seen = watchVisibility(el, '0px');
    let release: (() => void) | undefined;
    let dx = 0, dy = 0;
    let previous = '';
    const stop = subscribe(({ x, y, sx, sy }) => {
      if (!seen.visible) {
        release?.();
        release = undefined;
        return;
      }
      const r = el.getBoundingClientRect();
      const inside = x >= r.left && x < r.right && y >= Math.max(r.top, 72) && y < r.bottom;
      const p = progress.current;
      const lens = p > .76 && (inside || virtual);
      if (inside && !virtual && !release) release = suppressCursor();
      if (!inside && release) {
        release();
        release = undefined;
      }
      if (r.bottom <= 0 || r.top >= innerHeight) return;
      const px = (inside || virtual) ? sx - r.left - r.width / 2 : -r.width * .08;
      const py = (inside || virtual) ? sy - r.top - r.height / 2 : 0;
      dx += (px - dx) * .09;
      dy += (py - dy) * .09;
      const lx = virtual ? Math.min(r.width * .83, Math.max(r.width * .17, sx - r.left)) : x - r.left;
      const ly = virtual ? Math.min(r.height * .8, Math.max(r.height * .27, sy - r.top)) : y - r.top;
      const split = (1 - ramp(p, .64, .92)) * r.width * .11;
      const values = [dx * .88, dy * .75, px * .086 + split, py * .062 - split * .34, lx, ly];
      const next = values.map(v => v.toFixed(1) + 'px');
      const key = next.join() + lens;
      if (previous === key) return;
      previous = key;
      ['--x', '--y', '--rgb-x', '--rgb-y', '--lx', '--ly'].forEach((name, i) => el.style.setProperty(name, next[i]));
      el.classList.toggle(styles.lit, lens);
    });
    return () => {
      seen.stop();
      stop();
      release?.();
      el.classList.remove(styles.lit);
      movie.pause();
      running.current = false;
    };
  }, [enabled, virtual, subscribe, suppressCursor, reduce]);

  const statement = (
    <p className={styles.statement}>
      {t(copy.lead)}<em>{t(copy.emphasis)}</em>{t(copy.tail)}
    </p>
  );

  return (
    <section id="foco" ref={section} className={styles.section} aria-label={t(copy.eyebrow)}>
      <div ref={stage} className={styles.stage + ' foc-cursor-none'}>
        <div className={styles.opening}>
          <div className={styles.orbit} aria-hidden="true" />
          <div className={styles.follow} aria-hidden="true" />
          <h2 className={styles.title}>{t(copy.first)}</h2>
          <Eyebrow section line="var(--focus-magenta)" color="var(--focus-paper)" className={styles.eyebrow}>
            {t(copy.eyebrow)}
          </Eyebrow>
          <div aria-hidden="true" className={styles.cue}>
            {t(virtual ? copy.touch : copy.mouse)}
          </div>
        </div>
        <div className={styles.gate} aria-hidden="true">
          <video className={styles.film} ref={film} src={UMBRAL_FILM.src} poster={UMBRAL_FILM.poster}
            muted playsInline loop preload="none" disablePictureInPicture tabIndex={-1} />
        </div>
        <div className={styles.middle}>
          <h2 className={styles.title}><em>{t(copy.second)}</em></h2>
        </div>
        <div className={styles.ending}>
          <div className={styles.message}>
            <div className={styles.word} aria-hidden="true"><i /><i /><i /></div>
            {statement}
          </div>
          <div className={styles.spot} aria-hidden="true">
            <div className={styles.message}>
              <div className={styles.word}><i /></div>
              {statement}
            </div>
          </div>
          <div aria-hidden="true" className={styles.ring} />
        </div>
      </div>
    </section>
  );
}
