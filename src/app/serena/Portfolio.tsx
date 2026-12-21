'use client';

import Link from 'next/link';
import { WORKS, CONTACT } from '@/lib/content';
import { useTranslate } from '@/hooks/useTranslate';
import { useLanguage } from '@/context/LanguageContext';
import { Eyebrow } from '@/components/ui/Eyebrow';
import styles from './portfolio.module.css';

const projects = [
  {
    id: 'santa-tuca',
    role: { es: 'Edición audiovisual', en: 'Video editing' },
    text: {
      es: 'Edito los videos de YouTube de Santa Tuca y elijo qué momentos funcionan por sí solos como reels. Adapto el encuadre, el ritmo y los subtítulos para la pantalla vertical.',
      en: 'I edit Santa Tuca’s YouTube videos and pick moments that work as standalone reels. I adapt the framing, pacing and captions for vertical screens.',
    },
  },
  {
    id: 'lyh',
    role: { es: 'Gestión de redes y edición', en: 'Social media and editing' },
    text: {
      es: 'Para este mayorista de Once, planifico los contenidos, edito reels y coordino el diseño y la pauta. Mostramos cómo armar una vidriera y hacer un pedido a distancia.',
      en: 'I plan content, edit reels and coordinate design and paid media for this accessories wholesaler. We show retailers how to style their displays and order remotely.',
    },
  },
];

export function Portfolio() {
  const { t, lang } = useTranslate();
  const { toggle } = useLanguage();
  return (
    <main className={styles.page}>
      <nav className={styles.nav}>
        <Link href="/#contacto">← {t({ es: 'Volver a Focus', en: 'Back to Focus' })}</Link>
        <button onClick={toggle} lang={lang === 'es' ? 'en' : 'es'}>{lang === 'es' ? 'English' : 'Español'}</button>
      </nav>
      <header>
        <Eyebrow section line="var(--focus-magenta)" color="var(--focus-gray-300)">Portfolio</Eyebrow>
        <h1>Serena <em>Capella</em></h1>
        <p>{t({
          es: 'Dirijo Focus Creatives. Edito videos para YouTube y redes, coordino equipos de diseño y publicidad y desarrollo herramientas para automatizar la edición.',
          en: 'I lead Focus Creatives. I edit videos for YouTube and social media, coordinate design and advertising teams, and build tools to automate editing tasks.',
        })}</p>
      </header>
      <h2>{t({es: 'Trabajo profesional', en: 'Professional work'})}</h2>
      <div className={styles.grid}>
        {projects.map(project => {
          const work = WORKS.find(w => w.id === project.id);
          if (!work) return null;
          return (
            <article key={project.id}>
              <video controls playsInline poster={work.img} preload="none" src={work.video} aria-label={work.client} />
              <div>
                <span>{t(project.role)}</span>
                <h3>{work.client}</h3>
                <p>{t(project.text)}</p>
                {work.caseStudy?.links?.map(link => (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{t(link.label)} ↗</a>
                ))}
              </div>
            </article>
          );
        })}
      </div>
      <a href={'mailto:' + CONTACT.email}>{CONTACT.email}</a>
    </main>
  );
}
