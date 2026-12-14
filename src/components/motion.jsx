import { useEffect, useRef } from 'react';

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Adds `is-in` to the element once it scrolls into view (or has already been passed). */
export function useInView(ref) {
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          el.classList.add('is-in');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}

/** Wraps a diagram so its `.stage` children appear one after another when it is seen. */
export function Build({ className, children }) {
  const ref = useRef(null);
  useInView(ref);
  return (
    <div ref={ref} data-build="" className={className}>
      {children}
    </div>
  );
}

/**
 * Counts up to the number inside a label such as "10,000+", "~40%" or "<4 h".
 * The final value is what gets server-rendered, so it is correct without JavaScript.
 */
export function CountUp({ value }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\D*)([\d,]+)(.*)$/);
    if (!match || prefersReducedMotion()) return;
    const [, prefix, digits, suffix] = match;
    const target = Number(digits.replaceAll(',', ''));
    const show = (n) => {
      el.textContent = prefix + (digits.includes(',') ? n.toLocaleString('en-US') : n) + suffix;
    };

    let frame;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / 1400, 1);
        show(Math.round(target * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    show(0);
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  // Screen readers get the real value; the animated copy is decorative.
  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {value}
      </span>
    </>
  );
}
