import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { moreProjects, projects, type Project } from "@/content/portfolio"
import { Reveal } from "./motion"
import { ProjectLinks } from "./project-links"
import { ProjectVisual } from "./project-visual"

function Visual({ project, className, sizes }: { project: Project; className: string; sizes: string }) {
  const box = `block overflow-hidden border border-line ${className}`
  // Screenshots link to the case study. Figures stay interactive.
  return project.image
    ? <Link href={`/work/${project.slug}`} tabIndex={-1} aria-hidden="true" className={box}><ProjectVisual project={project} sizes={sizes} /></Link>
    : <div className={box}><ProjectVisual project={project} sizes={sizes} /></div>
}

function Heading({ project, index, large = false }: { project: Project; index: number; large?: boolean }) {
  return (
    <>
      <p className="label">{String(index + 1).padStart(2, "0")} {project.field}, {project.year}</p>
      <h3 className={`mt-2 font-medium tracking-[-0.03em] ${large ? "text-4xl md:text-6xl" : "text-3xl md:text-4xl"}`}>
        <Link href={`/work/${project.slug}`}>{project.title}</Link>
      </h3>
    </>
  )
}

export function Work() {
  const [lead, second, third, last] = projects
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line py-24 md:py-32">
      <div className="shell">
        <Reveal><h2 id="work-title" className="display text-5xl md:text-7xl">Selected work</h2></Reveal>

        <article className="group mt-14 md:mt-20">
          <Reveal><Visual project={lead} className="aspect-[4/3] sm:aspect-[2000/819]" sizes="(max-width: 1344px) 100vw, 1250px" /></Reveal>
          <Reveal className="mt-7 grid gap-x-10 gap-y-5 lg:grid-cols-12">
            <div className="lg:col-span-6"><Heading project={lead} index={0} large /></div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="text-xl leading-snug">{lead.summary}</p>
              <p className="mt-4 text-soft">{lead.problem}</p>
              <p className="label mt-5">{lead.stack.join(", ")}</p>
              <div className="mt-5"><ProjectLinks project={lead} /></div>
            </div>
          </Reveal>
        </article>

        <div className="mt-24 grid gap-x-10 gap-y-20 md:mt-36 lg:grid-cols-12">
          {[second, third].map((p, i) => (
            <article key={p.slug} className={`group ${i ? "lg:col-span-5 lg:mt-40" : "lg:col-span-7"}`}>
              <Reveal delay={i * 0.08}>
                <Visual project={p} className={i ? "min-h-[25rem] [&>div]:min-h-[25rem]" : "aspect-[1600/812]"} sizes="(max-width: 1024px) 100vw, 720px" />
                <div className="mt-6 max-w-xl">
                  <Heading project={p} index={i + 1} />
                  <p className="mt-3 text-lg leading-snug">{p.summary}</p>
                  <p className="mt-3 text-soft">{p.result}</p>
                  <p className="label mt-5">{p.stack.join(", ")}</p>
                  <div className="mt-5"><ProjectLinks project={p} /></div>
                </div>
              </Reveal>
            </article>
          ))}
        </div>

        <article className="group mt-24 md:mt-36">
          <Reveal className="grid items-end gap-x-10 gap-y-7 lg:grid-cols-12">
            <div className="lg:order-2 lg:col-span-8"><Visual project={last} className="" sizes="100vw" /></div>
            <div className="lg:col-span-4">
              <Heading project={last} index={3} />
              <p className="mt-3 text-lg leading-snug">{last.summary}</p>
              <p className="mt-3 text-soft">{last.result}</p>
              <p className="label mt-5">{last.stack.join(", ")}</p>
              <div className="mt-5"><ProjectLinks project={last} /></div>
            </div>
          </Reveal>
        </article>

        <Reveal className="mt-28 md:mt-40">
          <h3 className="text-2xl font-medium tracking-tight">More projects</h3>
          <ul className="mt-6 border-b border-line">
            {moreProjects.map((p) => (
              <li key={p.title} className="border-t border-line">
                <a href={p.href} className="group/link grid grid-cols-[1fr_auto] items-baseline gap-x-6 py-4 transition-colors hover:text-accent md:grid-cols-[1fr_1.2fr_4rem_auto]">
                  <span className="text-lg font-medium">{p.title}</span>
                  <span className="col-start-1 text-soft md:col-start-auto">{p.note}</span>
                  <span className="label hidden md:block">{p.year}</span>
                  <ArrowUpRight size={18} aria-hidden="true" className="col-start-2 row-start-1 self-center transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 md:col-start-4" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
