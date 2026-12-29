import { education, experience, type Entry } from "@/content/portfolio"
import { Reveal } from "./motion"

function Entries({ title, items }: { title: string; items: Entry[] }) {
  return (
    <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12">
      <Reveal className="lg:col-span-4"><h2 className="text-2xl font-medium tracking-tight">{title}</h2></Reveal>
      <ol className="lg:col-span-8">
        {items.map((e) => (
          <li key={e.title} className="border-t border-line py-8 first:border-0 first:pt-0">
            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-x-8">
                <h3 className="text-2xl font-medium tracking-[-0.02em] md:text-3xl">{e.title}</h3>
                <p className="label">{e.period}</p>
              </div>
              <p className="mt-1 text-soft">{e.org}, {e.place}</p>
              <p className="mt-4 max-w-2xl">{e.text}</p>
              {e.honours && (
                <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-3">
                  {e.honours.map((h) => (
                    <div key={h.term} className="border-t border-ink pt-3">
                      <dt className="label">{h.term}</dt>
                      <dd className="mt-2 text-lg font-medium leading-snug">{h.award}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {e.source && (
                <p className="mt-6"><a href={e.source.href} className="link link-on">{e.source.label}</a></p>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function Experience() {
  return (
    <section id="experience" aria-label="Experience and education" className="border-t border-line py-24 md:py-36">
      <div className="shell space-y-20 md:space-y-28">
        <Entries title="Experience" items={experience} />
        <Entries title="Education" items={education} />
      </div>
    </section>
  )
}
