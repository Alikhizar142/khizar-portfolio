import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { moreProjects, projects } from "@/content/portfolio"
import { Demo } from "./demos"
import { Reveal, Rise } from "./motion"
import { StackSection } from "./stack"

export function Projects() {
  return (
    <div id="projects">
      <h2 className="sr-only">Projects</h2>
      {projects.map((p) => (
        <StackSection
          key={p.slug} data-bar={p.color} data-dark={p.dark} data-nav="projects" aria-labelledby={p.slug}
          className={`flex min-h-svh items-center py-24 md:py-28 ${p.dark ? "text-white" : ""}`} style={{ backgroundColor: p.color }}
        >
          <div className="shell">
            <h3 id={p.slug} className="display text-[clamp(2.9rem,9vw,8.5rem)]"><Rise>{p.title}</Rise></h3>
            <div className="mt-10 grid gap-x-16 gap-y-14 md:mt-14 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <p className="font-semibold">{p.field}, {p.year}</p>
                <p className="mt-4 text-pretty text-2xl font-bold leading-[1.2] tracking-tight md:text-3xl">{p.summary}</p>
                <p className="mt-5 max-w-lg text-lg">{p.result}</p>
                <p className="mt-6 font-semibold">{p.stack.join(", ")}</p>
                <p className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-lg font-bold">
                  <Link href={`/work/${p.slug}`} aria-label={`How I built ${p.title}`} className="link">How I built it</Link>
                  {p.github && <a href={p.github} aria-label={`${p.title} on GitHub`} className="link">Code on GitHub</a>}
                  {p.demo && <a href={p.demo} aria-label={`${p.title} live demo`} className="link">Live demo</a>}
                </p>
              </Reveal>
              <Reveal className="lg:col-span-7" delay={0.1}><Demo slug={p.slug} /></Reveal>
            </div>
          </div>
        </StackSection>
      ))}
    </div>
  )
}

export function MoreProjects() {
  return (
    <section data-bar="#f8f1e5" data-nav="projects" aria-labelledby="more" className="relative bg-mist py-24 md:py-32">
      <div className="shell">
        <h2 id="more" className="display text-[clamp(2.6rem,7vw,6rem)]"><Rise>And a few more</Rise></h2>
        <ul className="mt-10 border-b-2 border-ink md:mt-14">
          {moreProjects.map((p) => (
            <li key={p.title} className="border-t-2 border-ink">
              <a href={p.href} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 py-5 transition-[background-color,padding] duration-300 ease-out hover:bg-turquoise hover:px-5 md:grid-cols-[1.2fr_1fr_auto]">
                <span className="text-2xl font-extrabold tracking-tight md:text-3xl">{p.title}</span>
                <span className="col-start-1 md:col-start-auto md:text-lg">{p.note}, {p.year}</span>
                <ArrowUpRight size={28} strokeWidth={2.25} aria-hidden="true" className="col-start-2 row-start-1 md:col-start-3" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
