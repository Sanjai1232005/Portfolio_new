import { useEffect, useRef, useState } from 'react';

const stages = [
  { name: 'Question', detail: 'A user asks about internal knowledge' },
  { name: 'Embed', detail: 'OpenAI embeddings' },
  { name: 'Retrieve', detail: 'Elasticsearch vector search · 10,000+ docs' },
  { name: 'Orchestrate', detail: 'Pydantic AI' },
  { name: 'Generate', detail: 'Multi-LLM' },
];
const models = ['Claude', 'Gemini', 'GPT'];

/** Schematic of the Zeus AI request path. Steps through the stages while visible. */
export default function RetrievalTrace() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef(null);
  const visible = useRef(true);
  const current = step % stages.length;

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting));
    io.observe(ref.current);
    const timer = setInterval(() => visible.current && setStep((s) => s + 1), 1500);
    return () => {
      clearInterval(timer);
      io.disconnect();
    };
  }, [paused]);

  return (
    <figure
      ref={ref}
      className="rounded-lg border border-line bg-surface/80"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <figcaption className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="eyebrow">Zeus AI · request path</span>
        <span className="eyebrow">Schematic</span>
      </figcaption>
      <ol className="px-5 py-3">
        {stages.map((stage, i) => {
          const on = i === current;
          const done = i < current;
          return (
            <li key={stage.name} className="relative flex gap-4 py-2.5">
              {i < stages.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`absolute top-[1.65rem] -bottom-2.5 left-[4px] w-px transition-colors duration-500 ${
                    done ? 'bg-accent/60' : 'bg-line'
                  }`}
                />
              )}
              <span
                aria-hidden="true"
                className={`mt-1.5 size-[9px] shrink-0 rounded-full border transition-all duration-500 ${
                  on
                    ? 'border-accent bg-accent shadow-[0_0_0_4px_rgb(240_168_104/0.15)]'
                    : done
                      ? 'border-accent/60 bg-accent/60'
                      : 'border-line-strong'
                }`}
              />
              <div className="min-w-0">
                <p className={`text-sm transition-colors duration-500 ${on ? 'text-ink' : 'text-muted'}`}>{stage.name}</p>
                <p className="font-mono text-[0.6875rem] leading-relaxed text-faint">{stage.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <ul className="grid grid-cols-3 border-t border-line" aria-label="Models">
        {models.map((model, i) => {
          const on = current === 4 && i === Math.floor(step / stages.length) % models.length;
          return (
            <li
              key={model}
              className={`border-l border-line py-3 text-center font-mono text-xs transition-colors duration-500 first:border-l-0 ${
                on ? 'bg-accent/10 text-accent' : 'text-muted'
              }`}
            >
              {model}
            </li>
          );
        })}
      </ul>
    </figure>
  );
}
