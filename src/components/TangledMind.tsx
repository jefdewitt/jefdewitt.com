"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

/**
 * The Tangled Mind: one continuous thread that untangles as the cursor moves
 * across it from left to right, and slowly tangles again when it leaves.
 * On touch screens, drag sideways to untangle it gradually, or tap to toggle;
 * vertical swipes still scroll the page. Enter or Space toggles it from the
 * keyboard.
 *
 * Both shapes are parametric curves sampled at the same N points, and every
 * frame blends each point between its tangled and untangled position. The
 * animation lives in refs and writes straight to the path, so React never
 * re-renders while it runs.
 */

const W = 480;
const H = 360;
const N = 560;
const TAU = Math.PI * 2;

/** Where the cursor sits at the far right. Just short of 1, so a whisper of the tangle remains. */
const MAX_HOVER_PROGRESS = 0.97;
/** How long the thread takes to catch up with the cursor, and to settle back when it leaves, in seconds. */
const FOLLOW_SECONDS = 0.28;
const UNTANGLE_SECONDS = 0.6;
const RETANGLE_SECONDS = 1.1;
/** How far a finger must move sideways before a touch counts as a drag rather than a tap, in pixels. */
const DRAG_THRESHOLD_PX = 8;
/** Dragging across this share of the illustration's width goes from tangled to untangled. */
const DRAG_SPAN = 0.85;
/** Idle breathing: tiny and very slow, so it never pulls the eye from the headline. */
const IDLE_AMOUNT = 0.05;
const IDLE_SPEED = 0.00035;

/**
 * The tangle: the thread winds round about eight times. Each loop's size,
 * tilt, squash and pointiness drift slowly, so no two loops match and the
 * whole reads as drawn by hand rather than plotted. `phase` drives the idle
 * breathing.
 */
function rawTangled(t: number, phase: number): [number, number] {
  const th = TAU * 8.6 * t + 0.4;
  const r = 1 - 0.34 * Math.sin(TAU * 1.6 * t + 0.9 + phase) - 0.2 * Math.sin(TAU * 4.3 * t + 2.1);
  const squash = 0.56 + 0.26 * Math.sin(TAU * 2.3 * t + 0.3 + phase * 0.7);
  const tilt = 1.5 * Math.sin(TAU * 1.05 * t + 1.3) + 0.7 * Math.sin(TAU * 3.1 * t + 4.0 + phase);
  // A second harmonic turns some ellipses into teardrops with pointed tips.
  const tip = 0.24 * Math.sin(TAU * 1.7 * t + 2.6);
  const c = Math.cos(th) + tip * Math.cos(2 * th);
  const s = Math.sin(th) + tip * Math.sin(2 * th);
  const lx = 104 * r * c;
  const ly = 104 * r * squash * s;
  const ct = Math.cos(tilt);
  const st = Math.sin(tilt);
  const dx = 44 * Math.sin(TAU * 1.3 * t + 2.2) + 36 * (t - 0.5);
  const dy = 24 * Math.sin(TAU * 1.9 * t + 0.6);
  return [(lx * ct - ly * st) * 1.22 + dx, (lx * st + ly * ct) * 0.86 + dy];
}

/** Scale and centre the tangle so it sits in the frame with even space around it. Measured once, at rest. */
const fit = (() => {
  const box = { w: W - 140, h: H - 96 };
  let x0 = Infinity;
  let x1 = -Infinity;
  let y0 = Infinity;
  let y1 = -Infinity;
  for (let i = 0; i < N; i++) {
    const [x, y] = rawTangled(i / (N - 1), 0);
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    y0 = Math.min(y0, y);
    y1 = Math.max(y1, y);
  }
  return { k: Math.min(box.w / (x1 - x0), box.h / (y1 - y0)), cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
})();

/** The untangled thread: nearly straight, with a slight organic curve. */
const UNTANGLED: [number, number][] = Array.from({ length: N }, (_, i) => {
  const t = i / (N - 1);
  return [
    36 + t * (W - 72),
    H / 2 + 16 * Math.sin(TAU * 0.9 * t + 0.5) + 6 * Math.sin(TAU * 2.3 * t + 1.7),
  ];
});

const smoothstep = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));

/**
 * The path at a given progress (0 tangled, 1 untangled). Progress sweeps along
 * the thread from its left end, so it straightens like a thread being pulled
 * rather than every loop shrinking at once.
 */
function threadPath(progress: number, phase: number): string {
  const sweep = 0.55;
  const xs = new Float64Array(N);
  const ys = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const k = smoothstep(progress * (1 + sweep) - t * sweep);
    const [rx, ry] = rawTangled(t, phase);
    const ax = W / 2 + (rx - fit.cx) * fit.k;
    const ay = H / 2 + (ry - fit.cy) * fit.k;
    const [bx, by] = UNTANGLED[i];
    xs[i] = ax + (bx - ax) * k;
    ys[i] = ay + (by - ay) * k;
  }
  // Quadratic curves through the midpoints keep the line silky between samples.
  const f = (n: number) => n.toFixed(1);
  let d = `M${f(xs[0])} ${f(ys[0])}`;
  for (let i = 1; i < N - 1; i++) {
    d += `Q${f(xs[i])} ${f(ys[i])} ${f((xs[i] + xs[i + 1]) / 2)} ${f((ys[i] + ys[i + 1]) / 2)}`;
  }
  return `${d}L${f(xs[N - 1])} ${f(ys[N - 1])}`;
}

/**
 * The words beneath the thread, by how far it has untangled. Each stage starts
 * at `from`. The left end straightens first, so "Working through" begins once
 * the tangle has visibly started to loosen.
 */
const STAGES = [
  { from: 0, label: "Tangled thoughts" },
  { from: 0.3, label: "Working through" },
  { from: 0.8, label: "Clarity" },
] as const;
/** Progress has to cross a boundary by this much before the words change, so they don't flicker. */
const STAGE_HYSTERESIS = 0.03;
/** Crossfade between stage words, in milliseconds. Matches the duration-150 class on the label. */
const STAGE_FADE_MS = 150;

function stageAt(progress: number, current: number): number {
  let next = current;
  while (next < STAGES.length - 1 && progress >= STAGES[next + 1].from + STAGE_HYSTERESIS) next++;
  while (next > 0 && progress < STAGES[next].from - STAGE_HYSTERESIS) next--;
  return next;
}

/** Rendered on the server too, so the tangle is there before any script runs. */
const RESTING_PATH = threadPath(0, 0);

export function TangledMind({ className = "" }: { className?: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const stageRef = useRef<HTMLSpanElement>(null);
  const [pressed, setPressed] = useState(false);
  /** The touch in progress: where it started, and whether it has become a drag. */
  const touch = useRef({ id: -1, startX: 0, startProgress: 0, width: 1, dragging: false });
  const anim = useRef({
    progress: 0,
    target: 0,
    toggled: false,
    hovering: false,
    visible: true,
    reduced: false,
    raf: 0,
    last: 0,
    stage: 0,
    fade: 0 as ReturnType<typeof setTimeout> | 0,
    kick: () => {},
  });

  useEffect(() => {
    const a = anim.current;
    const el = pathRef.current;
    const label = stageRef.current;
    const frame = frameRef.current;
    if (!el || !label || !frame) return;

    // Fade the old words out, swap them, fade the new ones in. The text is
    // written straight to the element so the animation never re-renders React.
    const showStage = (stage: number) => {
      a.stage = stage;
      clearTimeout(a.fade);
      if (a.reduced) {
        label.textContent = STAGES[stage].label;
        label.style.opacity = "1";
        return;
      }
      label.style.opacity = "0";
      a.fade = setTimeout(() => {
        label.textContent = STAGES[a.stage].label;
        label.style.opacity = "1";
      }, STAGE_FADE_MS);
    };

    const tick = (now: number) => {
      const dt = a.last ? Math.min(now - a.last, 64) / 1000 : 1 / 60;
      a.last = now;

      if (a.reduced) {
        a.progress = a.target;
      } else {
        const seconds = a.hovering
          ? FOLLOW_SECONDS
          : a.target > a.progress
            ? UNTANGLE_SECONDS
            : RETANGLE_SECONDS;
        a.progress += (a.target - a.progress) * (1 - Math.exp(-dt / seconds));
        if (Math.abs(a.target - a.progress) < 0.0005) a.progress = a.target;
      }

      const phase = a.reduced ? 0 : IDLE_AMOUNT * Math.sin(now * IDLE_SPEED);
      el.setAttribute("d", threadPath(a.progress, phase));

      const stage = stageAt(a.progress, a.stage);
      if (stage !== a.stage) showStage(stage);

      // Idle breathing keeps the loop going while the thread is on screen.
      a.raf = a.visible && !a.reduced ? requestAnimationFrame(tick) : 0;
    };

    a.kick = () => {
      if (a.raf || !a.visible) return;
      a.last = 0;
      a.raf = requestAnimationFrame(tick);
    };

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => {
      a.reduced = motion.matches;
      a.kick();
    };
    onMotion();
    motion.addEventListener("change", onMotion);

    // Pause entirely while the illustration is scrolled out of view. This
    // watches the wrapper, not the SVG path: Safari doesn't reliably report
    // intersections for elements inside an SVG, which left the thread frozen.
    const observer = new IntersectionObserver(([entry]) => {
      a.visible = entry.isIntersecting;
      if (a.visible) {
        a.kick();
      } else if (a.raf) {
        cancelAnimationFrame(a.raf);
        a.raf = 0;
      }
    });
    observer.observe(frame);

    return () => {
      motion.removeEventListener("change", onMotion);
      observer.disconnect();
      cancelAnimationFrame(a.raf);
      clearTimeout(a.fade);
      a.raf = 0;
      a.kick = () => {};
    };
  }, []);

  /**
   * Input means the thread is on screen, whatever the observer last said, so
   * a touch or hover always restarts the animation.
   */
  const wake = () => {
    anim.current.visible = true;
    anim.current.kick();
  };

  const settle = (toggled: boolean) => {
    const a = anim.current;
    a.toggled = toggled;
    a.hovering = false;
    a.target = toggled ? 1 : 0;
    setPressed(toggled);
    wake();
  };

  const toggle = () => settle(!anim.current.toggled);

  /** A drag that ends partway settles at whichever state is nearer. */
  const endTouch = () => {
    const t = touch.current;
    if (t.dragging) settle(anim.current.target >= 0.5);
    t.id = -1;
    t.dragging = false;
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "touch") return;
    const t = touch.current;
    t.id = e.pointerId;
    t.startX = e.clientX;
    t.startProgress = anim.current.target;
    t.width = e.currentTarget.getBoundingClientRect().width || 1;
    t.dragging = false;
  };

  /**
   * Touch: once the finger has moved sideways past the threshold, the drag
   * pulls the thread from wherever it was, so dragging right untangles and
   * dragging left tangles it again. `touch-action: pan-y` leaves vertical
   * swipes to the browser, which scrolls the page and cancels the touch.
   */
  const onTouchMove = (e: PointerEvent<HTMLDivElement>) => {
    const t = touch.current;
    if (e.pointerId !== t.id) return;
    const a = anim.current;
    const dx = e.clientX - t.startX;
    if (!t.dragging) {
      if (Math.abs(dx) < DRAG_THRESHOLD_PX) return;
      t.dragging = true;
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
    a.hovering = true;
    a.target = Math.min(1, Math.max(0, t.startProgress + dx / (t.width * DRAG_SPAN)));
    wake();
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return onTouchMove(e);
    const a = anim.current;
    const rect = e.currentTarget.getBoundingClientRect();
    // A little slack at each edge, so fully tangled and nearly untangled are easy to reach.
    const x = (e.clientX - rect.left) / rect.width;
    a.hovering = true;
    a.target = smoothstep((x - 0.06) / 0.88) * MAX_HOVER_PROGRESS;
    wake();
  };

  const onPointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const a = anim.current;
    a.hovering = false;
    a.target = a.toggled ? 1 : 0;
    a.kick();
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "touch" || e.pointerId !== touch.current.id) return;
    if (touch.current.dragging) {
      endTouch();
    } else {
      touch.current.id = -1;
      toggle();
    }
  };

  /** The browser took the touch over, usually to scroll. A tap that turned into a scroll does nothing. */
  const onPointerCancel = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" && e.pointerId === touch.current.id) endTouch();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <figure className={className}>
      <div
        ref={frameRef}
        role="button"
        tabIndex={0}
        aria-pressed={pressed}
        aria-label="The Tangled Mind: a tangled thread. Press to untangle it."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onKeyDown={onKeyDown}
        className="cursor-ew-resize touch-pan-y touch-pinch-zoom select-none overflow-hidden rounded-lg md:overflow-visible [-webkit-tap-highlight-color:transparent]"
      >
        {/*
          The thread only ever uses the middle ~62% of the frame's height. On
          narrow screens, where the illustration sits under the copy, negative
          margins trim the empty bands above and below (60 of 360 units each,
          12.5% of the width) without scaling the drawing. The wrapper clips
          to match, so the touch area is only what you can see and doesn't
          cover the links above. The thread stays clear of the trimmed edges.
        */}
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="-my-[12.5%] block h-auto w-full md:my-0"
          aria-hidden="true"
          focusable="false"
        >
          <path
            ref={pathRef}
            d={RESTING_PATH}
            fill="none"
            stroke="var(--color-forest)"
            strokeOpacity={0.85}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
      <figcaption className="mt-1 text-center">
        {/* Announced politely to screen readers as the stage changes. */}
        <span
          ref={stageRef}
          aria-live="polite"
          className="block text-[0.9375rem] text-ink-soft transition-opacity duration-150 ease-out"
        >
          {STAGES[0].label}
        </span>
        <span aria-hidden="true" className="mt-1 block text-xs text-ink-faint">
          {/* Chosen by pointer capability, not screen width: a phone or tablet gets the touch hint. */}
          <span className="[@media(hover:none)_and_(pointer:coarse)]:hidden">Hover to explore</span>
          <span className="hidden [@media(hover:none)_and_(pointer:coarse)]:inline">
            {/* Names the direction that does something from here, so a vertical swipe isn't the first guess. */}
            {pressed ? "← Drag left to tangle it again" : "Drag right to untangle →"}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
