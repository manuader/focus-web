'use client';

import Image from 'next/image';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
} from 'react';
import { useTranslate } from '@/hooks/useTranslate';
import { useWindowScroll } from '@/hooks/useWindowScroll';
import { useReducedMotion } from '@/hooks/useMediaQuery';
import { FocusButtonContent } from '@/components/ui/FocusButtonContent';
import ui from '@/components/ui/ui.module.css';
import {
  WORKS,
  SERVICE_BY_ID,
  CASE_SERVICE_TITLE,
  ACCENT_TEXT,
  COPY,
} from '@/lib/content';
import { CaseStudyOverlay } from './CaseStudyOverlay';
import styles from './trabajo.module.css';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const pad2 = (n: number) => String(n).padStart(2, '0');
const easeOut = (x: number) => 1 - (1 - x) ** 3;

/** Centre to first neighbour, and neighbour to neighbour, in card widths. */
const SPREAD = 0.8;
const SPREAD_FAR = 0.44;
/** How far a neighbour turns away from the reader, in degrees. */
const TURN = 42;
/** The centred case starts almost immediately; this only filters swipe frames. */
const DWELL = 70;
/** Minimal debounce so cards crossed during a swipe do not flash their films. */
const SETTLE = 70;
/** A mouse drag this long, in px, is a drag and not a click. */
const DRAG = 6;

type CardState = '' | 'wait' | 'play';

/**
 * The case gallery, as a deck seen through a lens, that turns sideways. The
 * deck is a horizontal scroller: a trackpad or a finger swipes it, a mouse
 * drags it or uses the arrows, and the page's own vertical scroll never
 * turns it. The case in the centre faces the reader, sharp and lit, and
 * its neighbours turn away behind it, darker and out of focus. A separate caption identifies the active case.
 *
 * Let the deck rest for under a second and the logo in the centre fades into
 * a short film of the work itself: a launch film of the site playing on a
 * phone, or the account's feed and reels. Every film opens and closes on the
 * same artwork as the card, so the fade has no seam. Turn it again, or scroll
 * the page away, and it fades back to the logo.
 *
 * The scroller lays out a row of even slots and snaps each one to the
 * centre; inside its slot, every frame, each card gets the transform that fans it
 * into the deck (the offset from its place in the row, its turn and scale),
 * read from the scroller's position. The deck is dealt in as the section
 * scrolls into view, and the cards lean into the travel while it turns.
 *
 * The page keeps its native vertical scroll at all times; watching the film
 * is optional and never holds the reader inside the section. All of it is
 * written through refs, inline transforms and data attributes;
 * React updates only when the selected case changes.
 */
export function Trabajo() {
  const { t } = useTranslate();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [detail, setDetail] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const work = WORKS[active];
  const study = detail === null ? null : WORKS[detail];
  const service = work && (work.caseStudy
    ? t(work.caseStudy.service)
    : work.services.map(id => t(CASE_SERVICE_TITLE[id] ?? SERVICE_BY_ID[id].title)).join(' + '));
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  /** The slots in the row (they snap), and the cards that turn inside them. */
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const turnRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const n = WORKS.length;
  /** The cases plus the empty frame at the end. */
  const total = n + 1;

  const motion = useRef({
    raf: 0,
    active: -1,
    /** Card width, and the distance between two cards in the row. */
    w: 0,
    step: 1,
    vh: 0,
    /** Where the deck was on the last frame, to tell how fast it turns. */
    last: 0,
    lean: 0,
    /** How far the deck has been dealt in: 0 below the fold, 1 once in view. */
    enter: 1,
    enterTarget: 1,
    primed: false,
    settle: 0,
    dwell: 0,
  });
  const drag = useRef({ x: 0, left: 0, id: -1, on: false, moved: false, t: 0, v: 0 });

  /** The deck's position, as a case index (fractional while it turns). */
  const position = useCallback(() => {
    const deck = deckRef.current;
    return deck ? deck.scrollLeft / motion.current.step : 0;
  }, []);

  /** Move a card between logo, the short wait, and its film. */
  const setState = useCallback((i: number, state: CardState) => {
    const card = cardRefs.current[i];
    if (card) card.dataset.state = state;
  }, []);

  /**
   * Fan the deck out around `pos`. `enter` is how far it has been dealt in,
   * `lean` how hard it is turning (-1 to 1, signed by direction).
   */
  const apply = useCallback(
    (pos: number, enter: number, lean: number) => {
      const m = motion.current;
      turnRefs.current.forEach((el, i) => {
        const slot = cardRefs.current[i];
        if (!el || !slot) return;
        const o = i - pos;
        const a = Math.abs(o);
        const dir = Math.sign(o);
        const near = Math.min(a, 1);
        const far = Math.max(0, a - 1);
        // Dealt in from below: the centre card leads, the rest trail by distance.
        const q = 1 - easeOut(clamp01(enter * 1.55 - Math.min(a, 3) * 0.18));
        // Where the deck wants the card, less where the row already put it.
        const x = dir * (near * SPREAD + far * SPREAD_FAR) * m.w * (1 + q * 0.5) - o * m.step;
        const y = q * m.vh * 0.46;
        const scale = (1 - 0.12 * near - 0.05 * Math.min(far, 2)) * (1 - 0.2 * q);
        const ry = -dir * near * TURN - lean * 9 * (1 - near);
        const rz = lean * 2.2 + dir * q * 10;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
          1,
        )}px, 0) perspective(1000px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(
          2,
        )}deg) scale(${scale.toFixed(4)})`;
        el.style.opacity = clamp01(1.25 - q * 1.25).toFixed(3);
        slot.style.zIndex = String(100 - Math.round(a * 10));
        el.style.visibility = a > 3.4 || q >= 1 ? 'hidden' : 'visible';
        el.style.setProperty('--n', near.toFixed(3));
        el.style.setProperty('--far', Math.min(far, 2).toFixed(3));
      });

      stageRef.current?.style.setProperty('--enter', enter.toFixed(3));

      const best = Math.max(0, Math.min(total - 1, Math.round(pos)));
      if (best !== m.active) {
        m.active = best;
        setActive(best);
      }
    },
    [total],
  );

  /**
   * One frame: read where the deck is and fan it out. Keeps running while
   * the deck turns, the lean dies down or the deal-in plays.
   */
  const tick = useCallback(() => {
    const m = motion.current;
    m.raf = 0;
    const pos = position();
    const v = pos - m.last;
    m.last = pos;
    // How fast it turns is the lean: strongest mid-turn, none at rest.
    const leanTarget = reduce ? 0 : Math.max(-1, Math.min(1, v * 9));
    m.lean =
      Math.abs(leanTarget - m.lean) < 0.002 ? leanTarget : m.lean + (leanTarget - m.lean) * 0.18;
    const rise = m.enterTarget - m.enter;
    m.enter = reduce || Math.abs(rise) < 0.002 ? m.enterTarget : m.enter + rise * 0.13;
    apply(pos, m.enter, m.lean);
    if (v !== 0 || m.lean !== 0 || m.enter !== m.enterTarget) m.raf = requestAnimationFrame(tick);
  }, [apply, position, reduce]);

  const frame = useCallback(() => {
    const m = motion.current;
    if (!m.raf) m.raf = requestAnimationFrame(tick);
  }, [tick]);

  /** Start fetching a case's film ahead of time, so it can start on cue. */
  const prime = useCallback(
    (i: number) => {
      const video = videoRefs.current[i];
      const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
        ?.saveData;
      if (!video || reduce || saveData || video.getAttribute('src')) return;
      video.preload = 'auto';
      video.src = video.dataset.src ?? '';
      video.load();
    },
    [reduce],
  );

  /** Pause offstage clips and restore the artwork. */
  const rest = useCallback(() => {
    const m = motion.current;
    clearTimeout(m.settle);
    clearTimeout(m.dwell);
    cardRefs.current.forEach((card, i) => {
      if (!card || !card.dataset.state) return;
      const wasPlaying = card.dataset.state === 'play';
      setState(i, '');
      if (wasPlaying) {
        videoRefs.current[i]?.pause();
      }
    });
  }, [setState]);

  /** Keep the current film playing through small vertical scroll adjustments. */
  const settle = useCallback(() => {
    const section = sectionRef.current;
    const m = motion.current;
    if (!section) return;
    const r = section.getBoundingClientRect();
    const vh = window.innerHeight;
    const onStage = r.top < vh * 0.35 && r.bottom > vh * 0.65;
    if (!onStage || drag.current.on || dialog.current?.open || document.hidden || reduce) {
      rest();
      return;
    }
    const pos = position();
    if (Math.abs(pos - m.active) < 0.02 && cardRefs.current[m.active]?.dataset.state) return;
    rest();
    // The wait is short: the film of the case being turned to is already on
    // its way by the time the deck lands on it.
    prime(Math.max(0, Math.min(total - 1, Math.round(position()))));
    m.settle = window.setTimeout(() => {
      const i = Math.max(0, Math.min(total - 1, Math.round(position())));
      const video = videoRefs.current[i];
      if (!video || !video.getAttribute('src')) return;
      setState(i, 'wait');
      m.dwell = window.setTimeout(() => {
        video.currentTime = 0;
        video
          .play()
          .then(() => {
            // The deck may have moved on while the video was getting ready.
            if (cardRefs.current[i]?.dataset.state === 'wait') {
              setState(i, 'play');
              prime(i + 1);
            } else video.pause();
          })
          .catch(() => setState(i, ''));
      }, DWELL - SETTLE);
    }, SETTLE);
  }, [position, prime, reduce, rest, setState, total]);

  useWindowScroll(() => {
    const section = sectionRef.current;
    const m = motion.current;
    if (!section) return;
    const r = section.getBoundingClientRect();
    const vh = window.innerHeight;
    // Dealt in over most of the screen of scroll before the section lands.
    m.vh = vh;
    m.enterTarget = reduce ? 1 : clamp01((vh - r.top) / (vh * 0.8));
    // Land where the reader is on the first frame; ease after that.
    if (!m.primed) {
      m.primed = true;
      m.enter = m.enterTarget;
    }
    frame();
    settle();
  });

  useEffect(() => {
    const section = sectionRef.current;
    const deck = deckRef.current;
    if (!section || !deck) return;
    const m = motion.current;
    const remeasure = () => {
      const first = cardRefs.current[0];
      const second = cardRefs.current[1];
      m.w = first?.offsetWidth ?? 0;
      m.step = Math.max(1, (second?.getBoundingClientRect().left ?? 0) - (first?.getBoundingClientRect().left ?? 0));
      m.last = position();
      m.primed = false;
      window.dispatchEvent(new Event('scroll'));
    };
    remeasure();
    const ro = new ResizeObserver(remeasure);
    ro.observe(section);
    const turn = () => {
      frame();
      settle();
    };
    deck.addEventListener('scroll', turn, { passive: true });
    // A tab in the background has no reader: stop the film. Back in view,
    // the wait starts over as if the scroll had just come to rest.
    const hidden = () => {
      if (document.hidden) rest();
      else settle();
    };
    document.addEventListener('visibilitychange', hidden);
    return () => {
      ro.disconnect();
      deck.removeEventListener('scroll', turn);
      document.removeEventListener('visibilitychange', hidden);
      cancelAnimationFrame(m.raf);
      clearTimeout(m.settle);
      clearTimeout(m.dwell);
      m.raf = 0;
    };
  }, [frame, position, rest, settle]);

  /** Turn the deck until case `i` sits in the centre. */
  const scrollToCase = useCallback(
    (i: number) => {
      const to = Math.max(0, Math.min(total - 1, i));
      deckRef.current?.scrollTo({
        left: to * motion.current.step,
        behavior: reduce ? 'auto' : 'smooth',
      });
    },
    [reduce, total],
  );

  const openCase = (i: number) => {
    rest();
    setDetail(i);
    dialog.current?.showModal();
  };

  const bringForward = (i: number) => (e: MouseEvent<HTMLElement>) => {
    if (i !== motion.current.active) {
      e.preventDefault();
      scrollToCase(i);
    } else if (i < n) {
      openCase(i);
    }
  };

  /** With a mouse, the case in the centre tips toward the pointer. */
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage || reduce || e.pointerType !== 'mouse') return;
    const r = stage.getBoundingClientRect();
    stage.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    stage.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const untilt = () => {
    stageRef.current?.style.setProperty('--px', '0');
    stageRef.current?.style.setProperty('--py', '0');
  };

  /**
   * A mouse has no sideways scroll of its own, so it drags the deck. Touch
   * and trackpads scroll it natively; a mouse wheel scrolls the page.
   */
  const dragStart = (e: PointerEvent<HTMLDivElement>) => {
    const deck = deckRef.current;
    if (!deck || e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = {
      x: e.clientX,
      left: deck.scrollLeft,
      id: e.pointerId,
      on: false,
      moved: false,
      t: e.timeStamp,
      v: 0,
    };
  };
  const dragMove = (e: PointerEvent<HTMLDivElement>) => {
    const deck = deckRef.current;
    const d = drag.current;
    if (!deck || d.id !== e.pointerId || !(e.buttons & 1)) return;
    const dx = e.clientX - d.x;
    if (!d.on) {
      if (Math.abs(dx) < DRAG) return;
      d.on = true;
      deck.setPointerCapture(e.pointerId);
      deck.dataset.drag = '1';
      rest();
    }
    const left = d.left - dx;
    const dt = Math.max(1, e.timeStamp - d.t);
    d.v = (left - deck.scrollLeft) / dt;
    d.t = e.timeStamp;
    deck.scrollLeft = left;
  };
  const dragEnd = (e: PointerEvent<HTMLDivElement>) => {
    const deck = deckRef.current;
    const d = drag.current;
    if (!deck || d.id !== e.pointerId) return;
    d.id = -1;
    if (!d.on) return;
    d.on = false;
    // The end of a drag is not a click on whatever was under the pointer.
    d.moved = true;
    window.setTimeout(() => {
      d.moved = false;
    }, 0);
    // Released mid-throw, the deck goes on to the next case in that direction.
    const pos = position();
    const to = Math.abs(d.v) > 0.4 ? (d.v > 0 ? Math.ceil(pos) : Math.floor(pos)) : Math.round(pos);
    scrollToCase(to);
    // Snapping stays off until the glide has landed, or it would cut it short.
    const done = () => {
      delete deck.dataset.drag;
      deck.removeEventListener('scrollend', done);
    };
    deck.addEventListener('scrollend', done);
    window.setTimeout(done, 700);
  };

  return (
    <section
      ref={sectionRef}
      id="trabajo"
      className={styles.trabajo}
      aria-label={t(COPY.a11y.trabajo)}
    >
      <div
        ref={stageRef}
        className={styles.stage}
        style={{ '--dwell': `${DWELL - SETTLE}ms` } as CSSProperties}
        onPointerMove={tilt}
        onPointerLeave={untilt}
      >
        <div className={styles.header}>
          <h2 className={styles.title}>{t(COPY.trabajo.title)}</h2>
          <div className={styles.controls}>
            <span className={styles.count}>
              {active < n ? pad2(active + 1) + ' / ' + pad2(n) : '✳'}
            </span>
            <button
              disabled={active === 0}
              type="button"
              className={styles.arrow}
              aria-label={t(COPY.a11y.prevCase)}
              onClick={() => scrollToCase(motion.current.active - 1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              disabled={active === n}
              type="button"
              className={styles.arrow}
              aria-label={t(COPY.a11y.nextCase)}
              onClick={() => scrollToCase(motion.current.active + 1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className={styles.info}>
          <div aria-live="polite" aria-atomic="true">
            <p className={styles.category}>
              {work ? t(work.category) : t(COPY.trabajo.nextCat)}
              {work?.status && ' · ' + t(work.status)}
            </p>
            <h3 className={styles.name}>{work?.client ?? t(COPY.trabajo.nextName)}</h3>
            {work && <p className={styles.service} style={{ color: ACCENT_TEXT[work.accent] }}>{service}</p>}
          </div>
          {work ? (
            <button
              type="button"
              className={`${ui.focusBtn} ${ui.focusBtnInverted}`}
              aria-haspopup="dialog"
              onClick={() => openCase(active)}
            >
              <FocusButtonContent mark="next">{t(COPY.trabajo.open)}</FocusButtonContent>
            </button>
          ) : (
            <a href="#contacto" className={ui.focusBtn}>
              <FocusButtonContent>{t(COPY.cta)}</FocusButtonContent>
            </a>
          )}
        </div>
        <div className={styles.body}>
          <div
            ref={deckRef}
            className={styles.deck}
            onPointerDown={dragStart}
            onPointerMove={dragMove}
            onPointerUp={dragEnd}
            onPointerCancel={dragEnd}
            onDragStart={(e) => e.preventDefault()}
            onClickCapture={(e) => {
              if (!drag.current.moved) return;
              drag.current.moved = false;
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            {WORKS.map((w, i) => {
              const face = (
                <span
                  ref={(el) => {
                    turnRefs.current[i] = el;
                  }}
                  className={styles.turn}
                >
                  <span className={styles.face}>
                    <Image
                      src={w.img}
                      alt=""
                      fill
                      sizes="(max-width: 700px) 80vw, 600px"
                      className={styles.art}
                    />
                    {w.video && (
                      <video
                        ref={(el) => {
                          videoRefs.current[i] = el;
                        }}
                        className={styles.film}
                        data-src={w.video}
                        muted
                        playsInline
                        preload="none"
                        disablePictureInPicture
                        aria-hidden="true"
                        tabIndex={-1}
                        onEnded={() => setState(i, '')}
                      />
                    )}
                    <span className={styles.sheen} />
                    {w.video && <span className={styles.wait} />}
                  </span>
                </span>
              );

              return (
                <article
                  key={w.id}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className={styles.card}
                  aria-label={w.client}
                  onClick={bringForward(i)}
                >
                  {face}
                </article>
              );
            })}

            {/* The empty frame: the next case in the collection. */}
            <a
              ref={(el) => {
                cardRefs.current[n] = el;
              }}
              href="#contacto"
              aria-label={t(COPY.trabajo.cta)}
              className={`${styles.card} ${styles.next}`}
              onClick={bringForward(n)}
              tabIndex={-1}
            >
              <span
                ref={(el) => {
                  turnRefs.current[n] = el;
                }}
                className={styles.turn}
              >
                <span className={`${styles.face} ${styles.faceEmpty}`}>
                  <span className={styles.plus} aria-hidden="true" />
                  <span className={styles.nextLabel}>{t(COPY.trabajo.cta)}</span>
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
      <dialog
        className={styles.dialog}
        ref={dialog}
        aria-label={study?.client}
        onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        onClose={() => { setDetail(null); settle(); }}
      >
        {study && (
          <div className={styles.detail}>
            <button type="button" className={styles.close} aria-label={t(COPY.trabajo.close)}
              onClick={() => dialog.current?.close()}>×</button>
            {study.video && (
              <video className={styles.player} controls playsInline muted autoPlay={!reduce}
                src={study.video} poster={study.img} aria-label={study.client} />
            )}
            <CaseStudyOverlay work={study} />
          </div>
        )}
      </dialog>
    </section>
  );
}
