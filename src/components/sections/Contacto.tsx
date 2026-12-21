'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useTranslate } from '@/hooks/useTranslate';
import { useWindowScroll } from '@/hooks/useWindowScroll';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import { useChromaticFlicker } from '@/hooks/useChromaticFlicker';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { FocusButtonContent } from '@/components/ui/FocusButtonContent';
import { COPY, CONTACT } from '@/lib/content';
import styles from './contacto.module.css';
import ui from '@/components/ui/ui.module.css';

const copy = COPY.contacto;

export function Contacto() {
  const { t } = useTranslate();
  const reduce = useReducedMotion();
  const bg = useRef<HTMLDivElement>(null);
  const email = useRef<HTMLAnchorElement>(null);
  const title = useChromaticFlicker<HTMLHeadingElement>();
  const [status, setStatus] = useState<'copy' | 'copied' | 'manual'>('copy');

  useWindowScroll(() => {
    if (reduce || !bg.current) return;
    const r = bg.current.parentElement!.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const shift = (r.top + (r.height - innerHeight) / 2) * -.12;
    bg.current.style.transform = 'translate3d(0,' + shift.toFixed(1) + 'px,0)';
  });

  useEffect(() => {
    if (status === 'copy') return;
    const timeout = window.setTimeout(() => setStatus('copy'), 3000);
    return () => window.clearTimeout(timeout);
  }, [status]);

  async function copyMail() {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setStatus('copied');
    } catch {
      // Keep the mailto link usable when browser permissions block clipboard access.
      if (email.current) {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(email.current);
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setStatus('manual');
    }
  }

  return (
    <section className={styles.contacto} id="contacto" aria-labelledby="contacto-title">
      <div ref={bg} className={styles.bgWrap} aria-hidden="true">
        <Image src="/assets/img-04.jpg" alt="" fill sizes="100vw" className={styles.bg} />
      </div>
      <div className={styles.overlay} aria-hidden="true" />
      <div className={styles.inner}>
        <Reveal>
          <Eyebrow section line="var(--focus-green)" color="var(--focus-paper)">
            {t(copy.eyebrow)}
          </Eyebrow>
          <h2 id="contacto-title" ref={title} className={styles.title}>
            {t(copy.title1)}<br />
            <em>{t(copy.title2)}</em>
          </h2>
        </Reveal>
        <div className={styles.panel}>
          <p>{t(copy.intro)}</p>
          <a href={CONTACT.whatsappHref + '?text=' + encodeURIComponent(t(copy.waMensaje))}
             target="_blank" rel="noopener noreferrer"
             className={[ui.focusBtn, styles.btn, styles.primary].join(' ')}>
            <FocusButtonContent>{t(copy.whatsapp)}</FocusButtonContent>
          </a>
          <a href={CONTACT.meetingHref} target="_blank" rel="noopener noreferrer"
             className={[ui.focusBtn, styles.btn].join(' ')}>
            <FocusButtonContent mark="external">{t(copy.agendar)}</FocusButtonContent>
          </a>
          <div className={styles.mail}>
            <a ref={email} href={'mailto:' + CONTACT.email}>{CONTACT.email}</a>
            <button type="button" onClick={copyMail} title={t(copy.copyMail)} aria-label={t(copy.copyMail)}>
              <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                {status === 'copied' ? <path d="M3 11l5 5L18 4" /> : <><rect x="7" y="7" width="11" height="11" /><path d="M4 13H2V2h11v2" /></>}
              </svg>
              <span role="status">{t(copy[status])}</span>
            </button>
          </div>
        </div>
      </div>
      <div className={styles.ghost} aria-hidden="true">FOCUS</div>
    </section>
  );
}
