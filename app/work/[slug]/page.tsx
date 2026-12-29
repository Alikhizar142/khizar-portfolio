import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ProjectLinks } from "@/components/project-links"
import { ProjectVisual } from "@/components/project-visual"
import { projects } from "@/content/portfolio"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return {}
  const { title, summary: description } = project
  return { title, description, alternates: { canonical: `/work/${slug}` }, openGraph: { title, description, url: `/work/${slug}` } }
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params
  const index = projects.findIndex((p) => p.slug === slug)
  if (index < 0) notFound()
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]

  return (
    <main id="main" className="pb-24 pt-14 md:pt-20">
      <article className="shell">
        <p className="label">{project.field}, {project.year}</p>
        <h1 className="display mt-4 text-[clamp(2.75rem,8vw,7rem)]">{project.title}</h1>
        <div className="mt-8 grid gap-x-10 gap-y-6 lg:grid-cols-12">
          <p className="text-xl leading-snug md:text-2xl lg:col-span-7">{project.summary}</p>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="label">{project.stack.join(", ")}</p>
            <div className="mt-4"><ProjectLinks project={project} caseStudy={false} /></div>
          </div>
        </div>
        <div className="group mt-12 overflow-hidden border border-line md:mt-16">
          <ProjectVisual project={project} sizes="(max-width: 1344px) 100vw, 1250px" priority />
        </div>
        <div className="mt-16 md:mt-24">
          <Part title="The problem"><p>{project.problem}</p></Part>
          <Part title="What I built">
            <ul className="space-y-4">{project.approach.map((a) => <li key={a}>{a}</li>)}</ul>
          </Part>
          <Part title="The result"><p>{project.result}</p></Part>
        </div>
      </article>
      <nav aria-label="Next project" className="shell mt-16 md:mt-24">
        <div className="border-t border-line pt-8">
          <p className="text-soft">Next project</p>
          <Link href={`/work/${next.slug}`} className="link display mt-2 inline-block text-4xl leading-tight md:text-6xl">{next.title}</Link>
        </div>
      </nav>
    </main>
  )
}

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-10 gap-y-3 border-t border-line py-10 lg:grid-cols-12">
      <h2 className="text-2xl font-medium tracking-tight lg:col-span-4">{title}</h2>
      <div className="max-w-2xl text-lg lg:col-span-8">{children}</div>
    </section>
  )
}
