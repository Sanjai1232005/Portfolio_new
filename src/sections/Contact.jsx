import { useState } from 'react';
import { profile } from '../data/content';
import { Arrow, External, GitHubIcon, LinkedInIcon, Reveal } from '../components/ui';

export default function Contact() {
  const [copied, setCopied] = useState('');
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent('Hello from your portfolio')}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied('Copied');
    } catch {
      setCopied('Select the address to copy');
    }
    setTimeout(() => setCopied(''), 2500);
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden border-t border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-28rem] left-1/2 -z-10 size-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(240_168_104/0.14),transparent)]"
      />
      <Reveal className="shell py-28 text-center md:py-40">
        <p className="eyebrow">
          <span className="text-accent">06</span>&ensp;Contact
        </p>
        <h2 id="contact-title" className="display mx-auto mt-6 max-w-4xl text-[clamp(3rem,9vw,7.5rem)]">
          Have a hard workflow? <em className="text-accent">Let’s talk.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-lg leading-relaxed text-muted">
          If you’re hiring for software or AI engineering, or want to compare notes on retrieval and agents, my inbox is
          the best place to start. I graduate in March 2027.
        </p>

        <p className="mt-10 font-mono text-[clamp(0.8125rem,3.6vw,1.25rem)] break-all select-all">{profile.email}</p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={mailto} className="btn btn-primary">
            Email me <Arrow />
          </a>
          <button type="button" onClick={copy} className="btn btn-ghost min-w-36">
            <span aria-live="polite">{copied || 'Copy address'}</span>
          </button>
        </div>

        <div className="mt-12 flex justify-center gap-8">
          <External href={profile.linkedin}>
            <LinkedInIcon /> LinkedIn <Arrow />
          </External>
          <External href={profile.github}>
            <GitHubIcon /> GitHub <Arrow />
          </External>
        </div>
      </Reveal>
    </section>
  );
}
