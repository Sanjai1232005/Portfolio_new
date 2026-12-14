import { useEffect, useRef, useState } from 'react';
import { nav, profile } from '../data/content';

export default function Nav() {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bar, setBar] = useState({ left: 0, width: 0 });
  const links = useRef({});
  const toggle = useRef(null);
  const progress = useRef(null);

  // The active section is the last one whose top has passed 40% of the viewport.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const range = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${range > 0 ? window.scrollY / range : 0})`;
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      let current = '';
      for (const { id } of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
      }
      setActive(atEnd ? nav.at(-1).id : current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const measure = () => {
      const el = links.current[active];
      setBar(el ? { left: el.offsetLeft, width: el.offsetWidth } : { left: 0, width: 0 });
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [active]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const wide = window.matchMedia('(min-width: 768px)');
    const onWide = () => wide.matches && setOpen(false);
    const page = [document.getElementById('main'), document.querySelector('footer')];
    document.documentElement.style.overflow = 'hidden';
    page.forEach((el) => el && (el.inert = true));
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.documentElement.style.overflow = '';
      page.forEach((el) => el && (el.inert = false));
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-line bg-bg/85 backdrop-blur-md' : 'border-transparent'
      }`}
    >
      <span
        ref={progress}
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 origin-left bg-accent"
        style={{ transform: 'scaleX(0)' }}
      />
      <div className="shell flex h-16 items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2 text-sm font-medium" onClick={() => setOpen(false)}>
          {profile.name}
          <span className="eyebrow hidden lg:inline">{profile.role}</span>
        </a>

        <nav aria-label="Main" className="relative hidden md:block">
          <ul className="flex">
            {nav.map(({ id, label }) => (
              <li key={id}>
                <a
                  ref={(el) => (links.current[id] = el?.parentElement)}
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className={`block px-3 py-2 text-[0.8125rem] transition-colors hover:text-ink ${
                    active === id ? 'text-ink' : 'text-muted'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <span
            aria-hidden="true"
            className="absolute -bottom-px h-px bg-accent transition-all duration-500 ease-out-soft"
            style={{ left: bar.left + 12, width: Math.max(bar.width - 24, 0) }}
          />
        </nav>

        <button
          ref={toggle}
          type="button"
          className="-mr-2 grid size-11 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-2.5 w-5">
            <span
              className={`absolute left-0 h-px w-5 bg-ink transition-all ${open ? 'top-1 rotate-45' : 'top-0'}`}
            />
            <span
              className={`absolute left-0 h-px w-5 bg-ink transition-all ${open ? 'top-1 -rotate-45' : 'top-2'}`}
            />
          </span>
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="h-[calc(100dvh-4rem)] overflow-y-auto bg-bg md:hidden">
          <ul className="shell pt-4">
            {nav.map(({ id, label }, i) => (
              <li key={id} className="rise border-b border-line" style={{ '--delay': `${i * 40}ms` }}>
                <a href={`#${id}`} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-4">
                  <span className="display text-4xl">{label}</span>
                  <span className="eyebrow">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
