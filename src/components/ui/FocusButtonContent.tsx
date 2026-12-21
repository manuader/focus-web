import type { ReactNode } from 'react';
import styles from './ui.module.css';

type Mark = 'contact' | 'down' | 'next' | 'external';

const arrows = {
  down: 'M10 2v15m-6-6 6 6 6-6',
  next: 'M2 10h15m-6-6 6 6-6 6',
  external: 'M4 16 16 4M5 4h11v11',
};

/** Keep the green square for conversation and use directional cues elsewhere. */
export function FocusButtonContent({ children, mark = 'contact' }: {
  children: ReactNode;
  mark?: Mark;
}) {
  return (
    <>
      <span className={styles.focusBtnLabel}>{children}</span>
      {mark === 'contact' ? (
        <span className={styles.contactMark} aria-hidden="true" />
      ) : (
        <svg className={styles.arrowMark} viewBox="0 0 20 20" aria-hidden="true" fill="none">
          <path d={arrows[mark]} stroke="currentColor" strokeWidth="1.8" />
        </svg>
      )}
    </>
  );
}
