import { education, principles } from '../data/content';
import { Reveal } from '../components/ui';
import { ScrollWords, tilt } from '../components/effects';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="shell py-24 md:py-36">
      <div className="grid gap-10 md:grid-cols-12">
        <p className="eyebrow md:col-span-3">
          <span className="text-accent">01</span>&ensp;About
        </p>
        <div className="md:col-span-9">
          <h2 id="about-title" className="display text-[clamp(2rem,4.4vw,3.5rem)] !leading-[1.1]">
            <ScrollWords
              parts={[
                ['The interesting part of AI engineering starts '],
                ['after the demo', true],
                [': retrieving the right context, fitting it into a real workflow, and keeping it running.'],
              ]}
            />
          </h2>

          <Reveal className="mt-12 grid gap-6 leading-relaxed text-muted sm:grid-cols-2 sm:gap-10">
            <p>
              I’m a Computer and Communication Engineering student at Amrita School of Engineering, Chennai. At Zetwerk
              I built Zeus AI and a cost-estimation tool for procurement; at Hexaware I worked on both ends of a hotel
              management product.
            </p>
            <p>
              My focus is retrieval-augmented generation, agentic AI and machine learning, held up by ordinary,
              dependable software engineering: APIs, databases, authentication, containers and cloud deployment.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mt-20 grid gap-10 md:grid-cols-12">
        <h3 className="eyebrow md:col-span-3">How I work</h3>
        <ol className="grid gap-4 md:col-span-9 lg:grid-cols-3">
          {principles.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 130} from="zoom">
              <div className="tilt spot h-full p-6" {...tilt}>
                <span className="font-mono text-xs text-accent">{String.fromCharCode(65 + i)}</span>
                <h4 className="mt-3 font-medium">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>

      <div className="mt-20 grid gap-10 md:grid-cols-12">
        <h3 className="eyebrow md:col-span-3">Education</h3>
        <ul className="md:col-span-9">
          {education.map((item) => (
            <Reveal as="li" key={item.school} from="left" className="grid gap-1 border-t border-line py-5 sm:grid-cols-[1fr_auto] sm:gap-6">
              <div>
                <p className="display text-2xl">{item.school}</p>
                <p className="mt-1 text-sm text-muted">{item.detail}</p>
              </div>
              <p className="font-mono text-xs text-faint sm:pt-2 sm:text-right">
                {item.date} · {item.place}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
