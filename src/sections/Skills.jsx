import { useState } from 'react';
import { skills } from '../data/content';
import { Reveal, SectionHeading } from '../components/ui';

const places = ['Zetwerk', 'HexaStay', 'Myra Foods', 'Proctoring Platform', 'IncidentLens'];

export default function Skills() {
  const [filter, setFilter] = useState(null);

  return (
    <section id="skills" aria-label="Technical skills" className="shell pb-24 md:pb-36">
      <SectionHeading index="04" label="Toolkit" title="What I build with.">
        Pick a project to see which tools it used.
      </SectionHeading>

      <div className="mb-8 flex flex-wrap gap-2 md:ml-[25%]" role="group" aria-label="Highlight skills by where they were used">
        {places.map((place) => (
          <button
            key={place}
            type="button"
            aria-pressed={filter === place}
            onClick={() => setFilter(filter === place ? null : place)}
            className={`min-h-9 cursor-pointer rounded-[4px] border px-3 text-xs transition-colors ${
              filter === place
                ? 'border-accent bg-accent text-bg'
                : 'border-line-strong text-muted hover:border-ink hover:text-ink'
            }`}
          >
            {place}
          </button>
        ))}
      </div>

      <dl>
        {skills.map(({ group, items }) => (
          <Reveal key={group} className="grid gap-4 border-t border-line py-6 md:grid-cols-12">
            <dt className="eyebrow !text-muted md:col-span-3 md:pt-2">{group}</dt>
            <dd className="md:col-span-9">
              <ul className="flex flex-wrap gap-x-7 gap-y-2">
                {items.map(({ name, used }, index) => {
                  const match = filter && used.includes(filter);
                  return (
                    <li
                      key={name}
                      style={{ '--i': index }}
                      className={`pop cursor-default text-xl tracking-tight transition-all duration-300 hover:-translate-y-1 hover:text-accent md:text-2xl ${
                        match ? 'text-accent' : filter ? 'text-ink/25' : 'text-ink'
                      }`}
                    >
                      {name}
                      {match && <span className="sr-only"> (used in {filter})</span>}
                    </li>
                  );
                })}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
