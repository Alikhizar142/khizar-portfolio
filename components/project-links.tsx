import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import type { Project } from "@/content/portfolio"

const arrow = "transition-transform duration-300 ease-out group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"

export function ProjectLinks({ project, caseStudy = true }: { project: Project; caseStudy?: boolean }) {
  const external = [
    { label: "GitHub", href: project.github },
    { label: "Live Demo", href: project.demo },
  ].filter((l) => l.href)

  return (
    <p className="flex flex-wrap gap-x-6 gap-y-2 font-medium">
      {caseStudy && (
        <Link href={`/work/${project.slug}`} aria-label={`${project.title} case study`} className="link link-on">Case Study</Link>
      )}
      {external.map((l) => (
        <a key={l.label} href={l.href} aria-label={`${project.title}: ${l.label}`} className="group/link link inline-flex items-center gap-1">
          {l.label} <ArrowUpRight size={16} aria-hidden="true" className={arrow} />
        </a>
      ))}
    </p>
  )
}
