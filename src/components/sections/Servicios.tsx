'use client';

import { useRef, type CSSProperties } from 'react';
import { useTranslate } from '@/hooks/useTranslate';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SERVICES, COPY, CONTACT } from '@/lib/content';
import { SPECTRUM } from './spectrum';
import { PrismaCompacto } from './PrismaCompacto';
import styles from './servicios.module.css';

export function Servicios() {
  const { t } = useTranslate();
  const sectionRef = useRef<HTMLElement>(null);
  const bandRefs = useRef<Array<HTMLElement | null>>([]);

  return (
    <section ref={sectionRef} className={styles.prisma} id="servicios" aria-label={t(COPY.a11y.servicios)}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div>
            <Eyebrow section line="var(--focus-blue)" color="var(--focus-gray-300)">
              {t(COPY.servicios.eyebrow)}
            </Eyebrow>
            <h2 className={styles.title}>{t(COPY.servicios.title)}</h2>
          </div>
          <p className={styles.intro}>{t(COPY.servicios.intro)}</p>
        </div>

        <div className={styles.stage}>
          <div className={styles.bands}>
            {SERVICES.map((service, index) => {
              const title = t(service.title);
              const message = t({
                es: `¡Hola, Focus! Me interesa el servicio de ${title}. ¿Podemos hablar de mi proyecto?`,
                en: `Hi Focus! I’m interested in ${title}. Can we discuss my project?`,
              });
              return (
                <details
                  key={service.id}
                  name="focus-services"
                  onToggle={({ currentTarget }) => {
                    if (currentTarget.open) {
                      currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
                    }
                  }}
                  className={styles.item}
                  style={{ '--c': SPECTRUM[index] } as CSSProperties}
                >
                  <summary
                    ref={element => { bandRefs.current[index] = element; }}
                    className={styles.band}
                  >
                    <span className={styles.bandNum} aria-hidden="true">{service.n}</span>
                    <span className={styles.bandCopy}>
                      <span className={styles.bandTitle}>{title}</span>
                      <span className={styles.bandDetail}>{t(service.detail)}</span>
                    </span>
                    <span className={styles.toggle} aria-hidden="true" />
                  </summary>
                  <div className={styles.scope}>
                    <p>{t(service.scope)}</p>
                    <a
                      href={`${CONTACT.whatsappHref}?text=${encodeURIComponent(message)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t({ es: 'Consultar por WhatsApp', en: 'Ask on WhatsApp' })}
                      <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" fill="none">
                        <path d="M3 13 13 3M4 3h9v9" stroke="currentColor" strokeWidth="1.7" />
                      </svg>
                    </a>
                  </div>
                </details>
              );
            })}
          </div>
          <div className={styles.bench}>
            <PrismaCompacto sectionRef={sectionRef} bandRefs={bandRefs} />
          </div>
        </div>
      </div>
    </section>
  );
}
