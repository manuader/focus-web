'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { useTranslate } from '@/hooks/useTranslate';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import { COPY } from '@/lib/content';
import { createPrismScene, type PrismScene } from './prismScene';
import { SPECTRUM } from './spectrum';
import styles from './servicios.module.css';

interface Props {
  sectionRef: RefObject<HTMLElement | null>;
  bandRefs: RefObject<Array<HTMLElement | null>>;
}

/** Scrub the prism and all seven services with the same reversible timeline. */
export function PrismaCompacto({ sectionRef, bandRefs }: Props) {
  const { t } = useTranslate();
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tagRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const panel = panelRef.current;
    const canvas = canvasRef.current;
    if (!section || !panel || !canvas) return;

    const scene: PrismScene | null = createPrismScene(canvas, SPECTRUM);
    if (!scene) return;

    let raf = 0;
    let visible = false;
    let shown: number | undefined;
    const bands = bandRefs.current;

    // The sticky travel is the trailing spacer, independent of open details.
    // The menu anchor lands at the end of that travel, with all services lit.
    let travel = 0;
    const progress = () => {
      if (reduce) return 0.96;
      const top = section.getBoundingClientRect().top;
      const approach = window.innerHeight * 0.45;
      const fraction = (approach + 72 - top) / (approach + travel);
      return Math.max(-0.16, Math.min(0.96, fraction * 1.12 - 0.16));
    };

    const measure = () => {
      travel = parseFloat(getComputedStyle(section, '::after').height);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width < 10 || height < 10) return;
      const canvasBox = canvas.getBoundingClientRect();
      const measuredEntries = bands.map((band) => {
        const box = band?.getBoundingClientRect();
        if (!box) return null;
        return {
          y: box.top + box.height / 2 - canvasBox.top,
          half: box.height / 2,
        };
      });
      const rayEntries =
        measuredEntries.length === SPECTRUM.length &&
        measuredEntries.every(
          (entry) => entry !== null && entry.y + entry.half > 0 && entry.y - entry.half < height,
        )
          ? measuredEntries.filter((entry): entry is { y: number; half: number } => entry !== null)
          : undefined;
      scene.resize(
        { W: width, H: height, top: 24, bottom: height - 24, rayEntries },
        Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3.2e6 / (width * height))),
      );
    };

    const placeTag = (sceneFrame: ReturnType<PrismScene['render']>) => {
      const tag = tagRef.current;
      if (!tag) return;
      const half = tag.offsetWidth / 2;
      const along = Math.max(
        half + 16,
        Math.min(sceneFrame.tag.room * 0.56, sceneFrame.tag.room - half - 12),
      );
      const x = sceneFrame.tag.x + Math.cos(sceneFrame.tag.angle) * along;
      const y = sceneFrame.tag.y + Math.sin(sceneFrame.tag.angle) * along;
      tag.style.transform =
        `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) ` +
        `translate(-50%, -50%) rotate(${sceneFrame.tag.angle.toFixed(4)}rad)`;
      tag.style.opacity = sceneFrame.tag.opacity.toFixed(3);
      tag.tabIndex = sceneFrame.tag.opacity > 0.5 ? 0 : -1;
      tag.style.pointerEvents = sceneFrame.tag.opacity > 0.5 ? 'auto' : 'none';
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible) return;

      const target = progress();
      if (shown === undefined || Math.abs(target - shown) < 0.0005) shown = target;
      else shown += (target - shown) * 0.18;
      const sceneFrame = scene.render(shown, reduce ? 0 : now / 1000);
      placeTag(sceneFrame);
      sceneFrame.rays.forEach((ray, index) => {
        const band = bands[index];
        const value = ray.toFixed(3);
        if (band && band.style.getPropertyValue('--ray') !== value) {
          band.style.setProperty('--ray', value);
        }
      });
      if (!reduce) raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          measure();
          kick();
        } else {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { rootMargin: '50px 0px' },
    );
    const ro = new ResizeObserver(() => {
      measure();
      kick();
    });

    io.observe(panel);
    ro.observe(canvas);
    // Moving the open panel can shift rays without resizing the canvas.
    bands.forEach(band => {
      if (band?.parentElement) ro.observe(band.parentElement);
    });
    ro.observe(section);
    measure();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [bandRefs, reduce, sectionRef]);

  return (
    <div ref={panelRef} className={styles.prismPanel}>
      <canvas ref={canvasRef} className={styles.prismCanvas} aria-hidden="true" />
      <a ref={tagRef} href="#contacto" aria-label={t(COPY.servicios.beamCta)} className={styles.prismTag}>
        {t(COPY.servicios.beam)}
      </a>
    </div>
  );
}
