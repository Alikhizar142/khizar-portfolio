"use client"

import { Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { navigation, profile } from "@/content/portfolio"

/** The bar takes the colour of whichever section is behind it. Sections set data-bar and data-dark. */
export function Nav() {
  const pathname = usePathname()
  const [bar, setBar] = useState({ color: "#f4eadb", dark: false, id: "" })
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("[data-bar]")]
    const behind = new Set<Element>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? behind.add(e.target) : behind.delete(e.target)))
        const el = sections.findLast((s) => behind.has(s))
        if (el) setBar({ color: el.dataset.bar!, dark: el.dataset.dark === "true", id: el.dataset.nav ?? el.id })
      },
      { rootMargin: "-32px 0px -95% 0px" },
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 transition-colors duration-300"
      style={{ backgroundColor: bar.color, color: bar.dark ? "#ffffff" : "#17323a" }}
    >
      <div className="shell flex h-16 items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)} className="text-lg font-extrabold tracking-tight">{profile.name}</Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 font-semibold">
            {navigation.map((n) => (
              <li key={n.id}>
                <Link href={`/#${n.id}`} aria-current={bar.id === n.id ? "true" : undefined} className="decoration-2 underline-offset-8 hover:underline aria-[current=true]:underline">{n.label}</Link>
              </li>
            ))}
            <li><a href={profile.resume} className="border-2 border-current px-4 py-1.5">Resume</a></li>
          </ul>
        </nav>
        <button type="button" className="-mr-3 flex size-12 items-center justify-center lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={26} strokeWidth={2.25} /> : <Menu size={26} strokeWidth={2.25} />}
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-auto lg:hidden" style={{ backgroundColor: bar.color }}>
        <ul className="shell pt-4">
          {[...navigation.map((n) => ({ label: n.label, href: `/#${n.id}` })), { label: "Resume", href: profile.resume }].map((n) => (
            <li key={n.label}><Link href={n.href} onClick={() => setOpen(false)} className="display block py-3 text-5xl">{n.label}</Link></li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
