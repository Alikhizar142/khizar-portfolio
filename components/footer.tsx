import { ArrowUp } from "lucide-react"
import { profile } from "@/content/portfolio"

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-8 text-[0.9375rem] text-soft">
        <p>© {new Date().getFullYear()} {profile.name}. Made in Dadyal.</p>
        <ul className="flex items-center gap-6">
          <li><a href={profile.github} className="link hover:text-ink">GitHub</a></li>
          <li><a href={profile.linkedin} className="link hover:text-ink">LinkedIn</a></li>
          <li>
            <a href="#top" className="group inline-flex items-center gap-1.5 hover:text-ink">
              Back to top <ArrowUp size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
