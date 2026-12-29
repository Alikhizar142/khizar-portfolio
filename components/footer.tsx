import { profile } from "@/content/portfolio"

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-2 py-7 font-medium">
        <p>© {new Date().getFullYear()} {profile.name}, {profile.location}</p>
        <a href="#top" className="link">Back to top</a>
      </div>
    </footer>
  )
}
