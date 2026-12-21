'use client';

import Link from 'next/link';
import { useTranslate } from '@/hooks/useTranslate';
import { NAV_LINKS, COPY } from '@/lib/content';
import styles from './footer.module.css';

const copy = COPY.footer;
const links = [...NAV_LINKS, { href: '#proceso', label: COPY.proceso.title }];

export function Footer() {
  const { t } = useTranslate();
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet="/assets/focus-logo-still.webp" type="image/webp" />
            <source srcSet="/assets/focus-logo-anim.webp" type="image/webp" />
            <img className={styles.brandMark} src="/assets/focus-logo-light.png"
              alt="FOCUS creatives" width={280} height={86} />
          </picture>
          <span className={styles.brandSub} aria-hidden="true">{copy.brandSub}</span>
        </div>
        <nav aria-label={t(copy.nav)}>
          <h3 className={styles.label}>{t(copy.nav)}</h3>
          <div className={styles.links}>
            {links.map(link => <a key={link.href} href={link.href}>{t(link.label)}</a>)}
          </div>
        </nav>
        <div className={styles.personal}>
          <h3 className={styles.label}>{t(copy.direction)}</h3>
          <Link href="/serena" className={styles.portfolio}>
            <span>Serena Capella</span>
            <span>{t(copy.portfolio)}
              <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                <path d="M3 10h14M11 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
      <div className={styles.bottom}>
        <span>© 2026 FOCUS creatives</span>
        <span>Buenos Aires, Argentina</span>
        <a href="#top">{t(copy.top)}
          <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
            <path d="M10 18V2M4 8l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
