import { useEffect, useRef } from 'react';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Full-page "vector space": drifting points that link to their neighbours and to the cursor,
 * with an occasional streak. Pauses when the tab is hidden.
 */
export function Starfield() {
  const ref = useRef(null);

  useEffect(() => {
    if (reduced()) return;
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const mouse = { x: -999, y: -999 };
    let w, h, points, frame;
    let streak = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(Math.round((w * h) / 11000), 120);
      points = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.7 + 0.5,
        phase: Math.random() * 6.28,
        warm: Math.random() < 0.3,
      }));
    };

    const link = (a, b, max, alpha) => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d > max) return;
      ctx.strokeStyle = `rgba(240,168,104,${alpha * (1 - d / max)})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 0.7;
      points.forEach((p, i) => {
        p.x = (p.x + p.vx + w) % w;
        p.y = (p.y + p.vy + h) % h;
        for (let j = i + 1; j < points.length; j++) link(p, points[j], 115, 0.2);
        link(p, mouse, 180, 0.5);
        const twinkle = 0.35 + 0.3 * Math.sin(time / 900 + p.phase);
        ctx.fillStyle = p.warm ? `rgba(240,168,104,${twinkle + 0.15})` : `rgba(237,235,230,${twinkle})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fill();
      });

      if (!streak && Math.random() < 0.006) streak = { x: Math.random() * w * 0.8, y: Math.random() * h * 0.5, life: 1 };
      if (streak) {
        const g = ctx.createLinearGradient(streak.x - 120, streak.y - 48, streak.x, streak.y);
        g.addColorStop(0, 'rgba(240,168,104,0)');
        g.addColorStop(1, `rgba(255,214,170,${streak.life * 0.8})`);
        ctx.strokeStyle = g;
        ctx.beginPath();
        ctx.moveTo(streak.x - 120, streak.y - 48);
        ctx.lineTo(streak.x, streak.y);
        ctx.stroke();
        streak.x += 9;
        streak.y += 3.6;
        streak.life -= 0.016;
        if (streak.life <= 0) streak = null;
      }
      frame = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => (mouse.x = mouse.y = -999);
    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) frame = requestAnimationFrame(draw);
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}

/** Opening sequence. CSS drives it, so it always clears even if scripts fail. Shown once per tab. */
export function Intro({ name, line }) {
  return (
    <div className="intro-screen" aria-hidden="true">
      <div className="orbit">
        <i />
        <i />
        <b />
      </div>
      <p className="intro-name display">{name}</p>
      <p className="intro-line eyebrow">{line}</p>
      <span className="intro-bar" />
    </div>
  );
}

/** Endless ticker of tools. Decorative: the same list is readable in the Toolkit section. */
export function Marquee({ items }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy}>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Words brighten one after another as the passage scrolls up the screen. */
export function ScrollWords({ parts }) {
  const ref = useRef(null);

  useEffect(() => {
    if (reduced()) return;
    const words = [...ref.current.querySelectorAll('[data-word]')];
    const update = () => {
      const { top } = ref.current.getBoundingClientRect();
      const progress = (window.innerHeight * 0.88 - top) / (window.innerHeight * 0.5);
      words.forEach((word, i) => {
        word.style.opacity = Math.min(Math.max(progress * words.length - i, 0.16), 1);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      words.forEach((word) => (word.style.opacity = ''));
    };
  }, []);

  return (
    <span ref={ref}>
      {parts.map(([text, accent], p) =>
        text.split(/(\s+)/).map((word, i) =>
          word.trim() ? (
            <span key={`${p}-${i}`} data-word="" className={accent ? 'text-accent italic' : undefined}>
              {word}
            </span>
          ) : (
            word
          ),
        ),
      )}
    </span>
  );
}

/** 3D tilt towards the cursor. Spread onto an element. */
export const tilt = {
  onPointerMove(e) {
    if (e.pointerType !== 'mouse' || reduced()) return;
    const el = e.currentTarget;
    const box = el.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    el.style.transform = `perspective(700px) rotateX(${-y * 9}deg) rotateY(${x * 9}deg) translateY(-4px)`;
    el.style.setProperty('--mx', `${e.clientX - box.left}px`);
    el.style.setProperty('--my', `${e.clientY - box.top}px`);
  },
  onPointerLeave(e) {
    e.currentTarget.style.transform = '';
  },
};
