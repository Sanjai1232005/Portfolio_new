import { achievements } from '../data/content';
import { Reveal, SectionHeading } from '../components/ui';

export default function Achievements() {
  return (
    <section id="achievements" aria-label="Achievements" className="shell pb-24 md:pb-36">
      <SectionHeading index="05" label="Recognition" title="Tested against a deadline." />
      <ul>
        {achievements.map((item, i) => (
          <Reveal
            as="li"
            key={item.title}
            delay={i * 120}
            from={i % 2 ? 'right' : 'left'}
            className="award group grid grid-cols-1 gap-3 border-t border-line py-8 transition-colors hover:border-accent/50 md:grid-cols-12 md:items-center"
          >
            <p
              className={`display text-6xl transition-all duration-500 ease-out-soft group-hover:translate-x-2 group-hover:text-accent md:col-span-4 lg:col-span-3 lg:text-7xl ${
                i === 0 ? 'text-accent italic' : 'text-ink italic'
              }`}
            >
              {item.rank}
            </p>
            <div className="md:col-span-6 lg:col-span-7">
              <h3 className="text-xl font-medium tracking-tight">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.body}</p>
            </div>
            <p className="font-mono text-sm text-muted md:col-span-2 md:text-right">{item.prize}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
