import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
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
    <main id="main">
      <article>
        <header data-bar={project.color} data-dark={project.dark} data-nav="projects" className={`pb-20 pt-32 md:pb-28 md:pt-44 ${project.dark ? "text-white" : ""}`} style={{ backgroundColor: project.color }}>
          <div className="shell">
            <p className="font-semibold">{project.field}, {project.year}</p>
            <h1 className="display mt-4 text-[clamp(2.9rem,10vw,9.5rem)]">{project.title}</h1>
            <p className="mt-8 max-w-3xl text-2xl font-bold leading-[1.2] tracking-tight md:text-3xl">{project.summary}</p>
            <p className="mt-6 font-semibold">{project.stack.join(", ")}</p>
            {project.github && <p className="mt-6 text-lg font-bold"><a href={project.github} className="link">Code on GitHub</a></p>}
          </div>
        </header>
        <div data-bar="#ffffff" data-nav="projects" className="bg-white py-20 md:py-28">
          <div className="shell">
            {project.image && (
              <Image src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} sizes="(max-width: 1440px) 100vw, 1310px" priority className="mb-20 h-auto w-full border-2 border-ink md:mb-28" />
            )}
            <Part title="The problem"><p>{project.problem}</p></Part>
            <Part title="What I built"><ul className="space-y-5">{project.approach.map((a) => <li key={a}>{a}</li>)}</ul></Part>
            <Part title="The result"><p>{project.result}</p></Part>
          </div>
        </div>
      </article>
      <Link href={`/work/${next.slug}`} data-bar={next.color} data-dark={next.dark} data-nav="projects" className={`group block py-20 md:py-28 ${next.dark ? "text-white" : ""}`} style={{ backgroundColor: next.color }}>
        <span className="shell block">
          <span className="block text-lg font-semibold">Next project</span>
          <span className="display mt-3 block text-[clamp(2.6rem,8vw,7rem)] decoration-[0.06em] underline-offset-[0.12em] group-hover:underline">{next.title}</span>
        </span>
      </Link>
    </main>
  )
}

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-16 gap-y-4 border-t-2 border-ink py-10 md:py-14 lg:grid-cols-12">
      <h2 className="text-3xl font-extrabold tracking-[-0.03em] md:text-4xl lg:col-span-5">{title}</h2>
      <div className="max-w-2xl text-xl leading-relaxed lg:col-span-7">{children}</div>
    </section>
  )
}
