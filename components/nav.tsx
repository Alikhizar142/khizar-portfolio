"use client"

import { Menu, Moon, Sun, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { navigation, profile } from "@/content/portfolio"

function ThemeToggle() {
  function toggle() {
    const root = document.documentElement
    const dark = root.dataset.theme !== "dark"
    if (dark) root.dataset.theme = "dark"
    else delete root.dataset.theme
    try { localStorage.theme = dark ? "dark" : "light" } catch {}
  }
  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark theme" className="flex size-11 items-center justify-center text-soft transition-colors hover:text-ink">
      <Moon size={18} strokeWidth={1.75} className="dark:hidden" aria-hidden="true" />
      <Sun size={18} strokeWidth={1.75} className="hidden dark:block" aria-hidden="true" />
    </button>
  )
}

export function Nav() {
  const pathname = usePathname()
  const [active, setActive] = useState("")
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (pathname !== "/") return setActive(pathname.startsWith("/work") ? "work" : "")
    setActive("")
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id)
        else setActive((a) => (a === e.target.id ? "" : a))
      }),
      { rootMargin: "-35% 0px -64% 0px" },
    )
    navigation.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="shell flex h-16 items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)} className="text-lg font-semibold tracking-tight">
          {profile.name}.
        </Link>
        <div className="flex items-center gap-2 md:gap-5">
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex gap-8 pr-3 text-[0.9375rem]">
              {navigation.map((n) => (
                <li key={n.id}>
                  <Link href={`/#${n.id}`} aria-current={active === n.id ? "true" : undefined} className="link text-soft hover:text-ink aria-[current=true]:text-ink">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <a href={profile.resume} className="hidden rounded-sm border border-line px-4 py-1.5 text-[0.9375rem] transition-colors hover:border-ink md:block">
            Resume
          </a>
          <button type="button" className="-mr-3 flex size-11 items-center justify-center md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] bg-bg md:hidden">
        <ul className="shell pt-6">
          {navigation.map((n) => (
            <li key={n.id} className="border-b border-line">
              <Link href={`/#${n.id}`} onClick={() => setOpen(false)} className="block py-4 text-3xl font-medium tracking-tight">{n.label}</Link>
            </li>
          ))}
          <li><a href={profile.resume} className="block py-5 text-soft">Resume (PDF)</a></li>
        </ul>
      </nav>
    </header>
  )
}
