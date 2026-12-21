'use client';

import { useRef } from 'react';
import { useTranslate } from '@/hooks/useTranslate';
import { useWindowScroll } from '@/hooks/useWindowScroll';
import { RingsMotif } from '@/components/ui/RingsMotif';
import { COPY } from '@/lib/content';
import styles from './manifiesto.module.css';

export function Manifiesto() {
  const { t } = useTranslate();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // The original reveal uses 65% of the pinned distance. Leave the rest for reading.
  useWindowScroll(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;
    const { top, height } = section.getBoundingClientRect();
    const travel = height - stage.offsetHeight;
    const progress = travel > 0 ? Math.min(1, Math.max(0, -top / (travel * 0.65))) : 1;
    const value = progress.toFixed(4);
    if (stage.style.getPropertyValue('--focus-progress') !== value) {
      stage.style.setProperty('--focus-progress', value);
    }
  });

  return (
    <section ref={sectionRef} id="nosotros" className={styles.manifiesto} aria-labelledby="nosotros-title">
      <div ref={stageRef} className={styles.sticky}>
        <RingsMotif radii={[90, 170, 260, 350]} strokeWidth={1} className={styles.rings} />
        <div className={styles.text}>
          <div className={styles.label}>{t(COPY.nosotros.eyebrow)}</div>
          <h2 id="nosotros-title" className={styles.big}>
            {t(COPY.nosotros.line1)}
            <br />
            {t(COPY.nosotros.pre)}
            <em className={styles.em}>{t(COPY.nosotros.em)}{t(COPY.nosotros.post)}</em>
          </h2>
          <p className={styles.sub}>
            <strong>{t(COPY.nosotros.team)}</strong>{' '}
            {t(COPY.nosotros.sub)}
          </p>
        </div>
        <div className={styles.hint} aria-hidden="true">{t(COPY.nosotros.hint)}</div>
      </div>
    </section>
  );
}
