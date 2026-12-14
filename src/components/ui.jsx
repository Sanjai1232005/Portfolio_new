import { useRef } from 'react';
import { useInView } from './motion';

export function Reveal({ as: Tag = 'div', delay = 0, from = '', className, children, ...rest }) {
  const ref = useRef(null);

  useInView(ref);

  return (
    <Tag ref={ref} data-reveal={from} className={className} style={{ '--delay': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

export function SectionHeading({ index, label, title, children }) {
  return (
    <Reveal as="header" className="draw-rule grid gap-6 pt-6 pb-12 md:grid-cols-12 md:pb-16">
      <p className="eyebrow md:col-span-3">
        <span className="text-accent">{index}</span>&ensp;{label}
      </p>
      <div className="md:col-span-9">
        <h2 className="wipe display text-[clamp(2.25rem,5vw,3.75rem)]">{title}</h2>
        {children && <p className="mt-4 max-w-xl leading-relaxed text-muted">{children}</p>}
      </div>
    </Reveal>
  );
}

export function Tags({ items, label = 'Technologies' }) {
  return (
    <ul className="tags" aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function External({ href, children, className = 'link', ...rest }) {
  return (
    <a href={href} className={className} target="_blank" rel="noreferrer" {...rest}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export const Arrow = () => (
  <svg className="arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M2.5 9.5l7-7M3.5 2.5h6v6" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

export const GitHubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

export const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M1.5 0h13C15.33 0 16 .67 16 1.5v13c0 .83-.67 1.5-1.5 1.5h-13C.67 16 0 15.33 0 14.5v-13C0 .67.67 0 1.5 0zM4.9 13.4V6.200H2.5v7.200h2.4zM3.7 5.200a1.400 1.400 0 100-2.800 1.400 1.400 0 000 2.800zM13.500 13.400V9.200c0-2.2-1.2-3.200-2.8-3.200-1.3 0-1.9.7-2.2 1.2v-1H6.100v7.200h2.4V9.600c0-.9.4-1.5 1.3-1.5.8 0 1.2.6 1.2 1.5v3.8h2.5z" />
  </svg>
);

/** Feeds the pointer position to the `.spot` highlight. */
export function trackSpot(event) {
  const el = event.currentTarget;
  const box = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${event.clientX - box.left}px`);
  el.style.setProperty('--my', `${event.clientY - box.top}px`);
}
