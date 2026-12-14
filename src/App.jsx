import Nav from './components/Nav';
import { Intro, Marquee, Starfield } from './components/effects';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';
import { profile, skills } from './data/content';

const ticker = skills.flatMap((group) => group.items.map((item) => item.name)).slice(0, 18);

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Intro name={profile.name} line="Software Engineer · AI Systems · Full Stack" />
      <Starfield />
      <Nav />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <Marquee items={ticker} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <footer className="border-t border-line">
        <div className="shell flex flex-col gap-3 py-8 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <a href="#top" className="hover:text-ink">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
