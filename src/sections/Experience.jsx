import { experience } from '../data/content';
import { Arrow, Reveal, SectionHeading, Tags } from '../components/ui';

export default function Experience() {
  return (
    <section id="experience" aria-label="Experience" className="shell pb-24 md:pb-36">
      <SectionHeading index="02" label="Experience" title="Shipped inside real teams.">
        Two software engineering internships and one freelance build, from enterprise retrieval to consumer ordering.
      </SectionHeading>

      <ol>
        {experience.map((job) => (
          <li key={job.company} className="grid gap-6 border-t border-line py-10 md:grid-cols-12 md:py-14">
            <div className="md:col-span-3">
              <Reveal from="left" className="md:sticky md:top-24">
                <p className="font-mono text-xs text-ink">{job.period}</p>
                <p className="mt-1 font-mono text-xs text-faint">{job.place}</p>
              </Reveal>
            </div>
            <Reveal from="right" className="timeline md:col-span-9 md:pl-8">
              <h3 className="display text-3xl md:text-[2.5rem]">{job.company}</h3>
              <p className="mt-2 text-sm text-accent">{job.role}</p>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed">{job.summary}</p>
              <ul className="mt-5 max-w-2xl space-y-3">
                {job.points.map((point) => (
                  <li key={point} className="relative pl-6 text-[0.9375rem] leading-relaxed text-muted">
                    <span aria-hidden="true" className="absolute top-[0.8em] left-0 h-px w-3 bg-line-strong" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Tags items={job.stack} />
              </div>
              {job.link && (
                <a href={job.link.href} className="link mt-6">
                  {job.link.label} <Arrow />
                </a>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
