import { impact, profile } from '../data/content';
import { Arrow, External, GitHubIcon, LinkedInIcon, Reveal, trackSpot } from '../components/ui';
import { CountUp } from '../components/motion';
import RetrievalTrace from '../visuals/RetrievalTrace';

const delay = (ms) => ({ '--delay': `${ms}ms` });
const [firstName, initial] = profile.name.split(' ');
const roles = ['Software Engineer', 'RAG Systems Builder', 'Agentic AI Developer', 'Full Stack Developer'];

export default function Hero() {
  return (
    <div id="top" className="relative" onPointerMove={trackSpot}>
      {/* Ambient light and ruled grid, fading out below the fold. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,black_40%,transparent)]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(236_232_224/0.045)_1px,transparent_1px)] bg-[size:calc(100%/6)_100%]" />
        <div className="cursor-glow absolute inset-0" />
        <div className="drift absolute -top-40 right-[-10%] size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(240_168_104/0.11),transparent)]" />
      </div>

      <div className="shell relative grid min-h-svh content-center items-center gap-14 pt-24 pb-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
        <p className="rise flex items-center gap-2.5 eyebrow !text-muted">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent shadow-[0_0_0_3px_rgb(240_168_104/0.18)]" />
          {profile.status}
        </p>

        <h1 className="mt-7">
          <span className="sr-only">{profile.name}</span>
          {/* Letters rise one by one out of a mask. */}
          <span aria-hidden="true" className="name-mask display block text-[clamp(4.75rem,21vw,8.5rem)] !leading-[0.95] whitespace-nowrap">
            {[...firstName].map((char, i) => (
              <span key={i} className="letter name-ink" style={delay(120 + i * 60)}>
                {char}
              </span>
            ))}{' '}
            <em className="letter name-accent" style={delay(180 + firstName.length * 60)}>
              {initial}.
            </em>
          </span>
          <span className="sr-only">, </span>
          <span className="mt-5 flex">
            <ul className="roles" aria-label="Roles">
              {roles.map((role, i) => (
                <li key={role} className="rise" style={delay(520 + i * 110)}>
                  {role}
                </li>
              ))}
            </ul>
          </span>
        </h1>

          <div className="rise mt-8 border-t border-line pt-8 lg:mr-8" style={delay(640)}>
            {/* Set in the sans so it supports the serif name instead of competing with it. */}
            <p className="max-w-xl text-[clamp(1.5rem,2.6vw,2.125rem)] leading-[1.25] tracking-[-0.025em] text-balance text-muted">
              I build AI systems that <span className="text-ink">business teams actually use.</span>
            </p>
            <p className="mt-6 max-w-xl leading-relaxed text-muted">
              Across two software engineering internships and freelance work, I have shipped a RAG application over
              10,000+ internal documents, an AI cost-estimation tool, and full-stack products with React, Node.js,
              Spring Boot and PostgreSQL.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn btn-primary">
                Explore My Work
              </a>
              <a href="#contact" className="btn btn-ghost">
                Get In Touch
              </a>
              <External href={profile.resume} className="btn btn-ghost">
                View Resume <Arrow />
              </External>
              <div className="flex gap-1 sm:ml-3">
                <External href={profile.github} className="grid size-11 place-items-center text-muted transition-colors hover:text-ink" aria-label="GitHub (opens in a new tab)">
                  <GitHubIcon />
                </External>
                <External href={profile.linkedin} className="grid size-11 place-items-center text-muted transition-colors hover:text-ink" aria-label="LinkedIn (opens in a new tab)">
                  <LinkedInIcon />
                </External>
              </div>
            </div>
          </div>
        </div>
        <div className="rise lg:col-span-4" style={delay(780)}>
            <RetrievalTrace />
            <a href="#zeus" className="link mt-4 !text-xs !text-muted">
              How Zeus AI works <Arrow />
            </a>
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About">
        <span />
      </a>

      <section aria-label="Impact at a glance" className="border-y border-line bg-surface/60">
        <dl className="shell grid grid-cols-2 lg:grid-cols-4">
          {impact.map((item, i) => (
            <Reveal
              key={item.label}
              delay={i * 70}
              className="flex flex-col border-line py-8 pr-4 odd:border-r even:pl-5 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0"
            >
              <dt className="order-2 mt-2 text-sm leading-snug text-muted">
                {item.label}
                <span className="eyebrow mt-2 block">{item.where}</span>
              </dt>
              <dd className="display order-1 text-[clamp(2.5rem,5vw,3.75rem)]">
                <CountUp value={item.value} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </section>
    </div>
  );
}
