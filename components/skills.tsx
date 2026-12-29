"use client"

import { useState } from "react"
import { skills } from "@/content/portfolio"
import { Rise } from "./motion"

const list = (items: string[]) => (items.length < 2 ? items[0] : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`)

export function Skills() {
  const [active, setActive] = useState(skills[0])
  return (
    <section id="skills" data-bar="#ffffff" aria-labelledby="skills-title" className="bg-white py-24 md:py-36">
      <div className="shell">
        <h2 id="skills-title" className="display text-[clamp(2.6rem,7vw,6rem)]"><Rise>What I build with</Rise></h2>
        <p className="mt-6 min-h-[4.5rem] max-w-3xl text-xl leading-snug md:min-h-16 md:text-2xl" aria-live="polite">
          <span className="font-extrabold text-signal">{active.name}</span>, used in {list(active.usedIn)}.
        </p>
        <ul className="mt-8 flex flex-wrap gap-2 md:gap-3">
          {skills.map((s) => (
            <li key={s.name}>
              <button
                type="button" aria-pressed={s.name === active.name}
                onClick={() => setActive(s)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(s)} onFocus={() => setActive(s)}
                className="display bg-mist px-4 py-3 text-2xl leading-none tracking-[-0.03em] transition-colors aria-pressed:bg-turquoise sm:text-4xl md:px-6 md:py-5 lg:text-5xl"
              >
                {s.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
