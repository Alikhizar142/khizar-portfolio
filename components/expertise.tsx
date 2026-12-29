import { BrainCircuit, Database, PanelsTopLeft, ScanEye, Server, Workflow } from "lucide-react"
import { expertise } from "@/content/portfolio"
import { Reveal } from "./motion"

const icons = { brain: BrainCircuit, scan: ScanEye, workflow: Workflow, layout: PanelsTopLeft, server: Server, database: Database }

export function Expertise() {
  return (
    <section aria-labelledby="expertise-title" className="border-t border-line py-24 md:py-32">
      <div className="shell">
        <Reveal><h2 id="expertise-title" className="display text-5xl md:text-7xl">Technical expertise</h2></Reveal>
        <ul className="mt-14 border-b border-line md:mt-20">
          {expertise.map((g) => {
            const Icon = icons[g.icon]
            return (
              <li key={g.title} className="border-t border-line">
                <Reveal className="grid gap-x-10 gap-y-2 py-6 md:grid-cols-12 md:py-7">
                  <h3 className="flex items-start gap-4 text-lg font-medium leading-snug md:col-span-5">
                    <Icon size={20} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 shrink-0 text-soft" />{g.title}
                  </h3>
                  <p className="pl-9 text-lg text-soft md:col-span-7 md:pl-0">{g.items.join(", ")}</p>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
