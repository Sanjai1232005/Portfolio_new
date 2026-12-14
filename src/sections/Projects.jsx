import { projects } from '../data/content';
import { Arrow, External, GitHubIcon, Reveal, SectionHeading, Tags, trackSpot } from '../components/ui';
import { Build, CountUp } from '../components/motion';
import ZeusDiagram from '../visuals/ZeusDiagram';
import AgentGraph from '../visuals/AgentGraph';
import ProctorView from '../visuals/ProctorView';

function Caption({ children }) {
  return <p className="mt-4 text-center font-mono text-[0.625rem] tracking-wider text-faint">{children}</p>;
}

function CaseStudy({ project }) {
  return (
    <Reveal>
      <article id="zeus" className="spot" onPointerMove={trackSpot}>
        <div className="grid lg:grid-cols-2">
          <div className="p-6 sm:p-10">
            <p className="eyebrow !text-accent">{project.context}</p>
            <h3 className="display mt-4 text-6xl sm:text-7xl">{project.name}</h3>
            <p className="mt-4 max-w-md text-lg leading-relaxed">{project.tagline}</p>

            <h4 className="eyebrow mt-10">Problem</h4>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{project.problem}</p>

            <h4 className="eyebrow mt-8">Implementation</h4>
            <dl className="mt-2">
              {project.build.map(([term, text]) => (
                <div key={term} className="grid gap-1 border-b border-line py-3 last:border-b-0 sm:grid-cols-[7rem_1fr] sm:gap-4">
                  <dt className="text-sm font-medium">{term}</dt>
                  <dd className="text-sm leading-relaxed text-muted">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="dotgrid flex flex-col justify-center border-t border-line p-4 sm:p-8 lg:border-t-0 lg:border-l">
            <Build>
              <ZeusDiagram />
            </Build>
            <Caption>ARCHITECTURE SCHEMATIC · NOT A PRODUCT SCREENSHOT</Caption>
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-line px-6 py-5 sm:px-10 md:flex-row md:items-center md:justify-between">
          <Tags items={project.stack} />
          <p className="text-xs text-faint">{project.note}</p>
        </div>
      </article>
    </Reveal>
  );
}

function AgentCase({ project }) {
  return (
    <Reveal className="mt-6">
      <article className="spot" onPointerMove={trackSpot}>
        <div className="grid gap-6 p-6 sm:p-10 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow !text-accent">{project.context}</p>
            <h3 className="display mt-4 text-5xl sm:text-7xl">{project.name}</h3>
            <p className="mt-4 max-w-md text-lg leading-relaxed">{project.tagline}</p>
          </div>
          <div>
            <h4 className="eyebrow">Problem</h4>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{project.problem}</p>
          </div>
        </div>

        <div className="dotgrid border-y border-line p-4 sm:p-8">
          <Build>
            <AgentGraph />
          </Build>
          <Caption>WORKFLOW SCHEMATIC · NOT A PRODUCT SCREENSHOT</Caption>
        </div>

        <h4 className="sr-only">Design</h4>
        <dl className="grid sm:grid-cols-2 lg:grid-cols-4">
          {project.design.map(([term, text]) => (
            <div key={term} className="border-b border-line p-6 sm:px-8 lg:border-r lg:last:border-r-0">
              <dt className="text-sm font-medium">{term}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{text}</dd>
            </div>
          ))}
        </dl>
        <div className="border-b border-line px-6 py-8 sm:px-10">
          <h4 className="eyebrow">Measured results · dev split</h4>
          <dl className="mt-4 grid grid-cols-3 gap-3 sm:gap-8">
            {project.results.map(([value, label]) => (
              <div key={label} className="flex flex-col border-t border-line-strong pt-3">
                <dt className="order-2 mt-1 text-xs leading-snug text-faint">{label}</dt>
                <dd className="display order-1 text-3xl sm:text-4xl">
                  <CountUp value={value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex flex-col gap-4 px-6 py-5 sm:px-10">
          <Tags items={project.stack} />
          <p className="text-xs text-faint">{project.note}</p>
          {project.demo ? (
            <External href={project.demo} className="btn btn-primary mt-2 self-start">
              <span aria-hidden="true" className="live-dot" /> Live demo <Arrow />
            </External>
          ) : (
            <External href={project.repo} className="link self-start">
              <GitHubIcon /> View source <span className="sr-only">for {project.name}</span>
              <Arrow />
            </External>
          )}
        </div>
      </article>
    </Reveal>
  );
}

function ProjectCard({ project, visual }) {
  return (
    <Reveal className="mt-6">
      <article className="spot grid lg:grid-cols-2" onPointerMove={trackSpot}>
        <div className="dotgrid flex min-w-0 flex-col justify-center border-b border-line p-5 sm:p-8 lg:border-r lg:border-b-0">
          {visual}
          <Caption>ILLUSTRATION · NOT A PRODUCT SCREENSHOT</Caption>
        </div>
        <div className="flex min-w-0 flex-col p-6 sm:p-10">
          <p className="eyebrow !text-accent">{project.context}</p>
          <h3 className="display mt-3 text-4xl">{project.name}</h3>
          <p className="mt-3 leading-relaxed">{project.tagline}</p>

          <h4 className="eyebrow mt-7">Problem</h4>
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.problem}</p>
          <h4 className="eyebrow mt-5">Implementation</h4>
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.solution}</p>

          <dl className="grid grid-cols-3 gap-3 pt-8">
            {project.results.map(([value, label]) => (
              <div key={label} className="flex flex-col border-t border-line-strong pt-3">
                <dt className="order-2 mt-1 min-h-[2.1rem] text-xs leading-snug text-faint">{label}</dt>
                <dd className="display order-1 text-3xl">
                  <CountUp value={value} />
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-7">
            <Tags items={project.stack} />
          </div>
          <External href={project.repo} className="link mt-6 self-start">
            <GitHubIcon /> View source <span className="sr-only">for {project.name}</span>
            <Arrow />
          </External>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="work" aria-label="Featured projects" className="shell pb-24 md:pb-36">
      <SectionHeading index="03" label="Selected work" title="AI features, with the product built around them.">
        Retrieval, agents and computer vision, each aimed at a slow manual process.
      </SectionHeading>
      <CaseStudy project={projects.zeus} />
      <AgentCase project={projects.incidentLens} />
      <ProjectCard project={projects.proctor} visual={<ProctorView />} />
    </section>
  );
}
