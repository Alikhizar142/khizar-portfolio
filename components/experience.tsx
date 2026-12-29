import { experience } from "@/content/portfolio"
import { Reveal, Rise } from "./motion"

export function Experience() {
  return (
    <section id="experience" data-bar="#ffffff" aria-labelledby="experience-title" className="bg-white py-24 md:py-36">
      <div className="shell">
        <h2 id="experience-title" className="display text-[clamp(2.6rem,7vw,6rem)]"><Rise>Where I’ve worked</Rise></h2>
        <ol className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-3">
          {experience.map((e, i) => (
            <li key={e.title} className="contents">
              <Reveal delay={i * 0.08} className={`flex min-h-80 flex-col p-7 md:p-8 lg:min-h-[27rem] ${["bg-ink text-white", "bg-turquoise", "bg-signal text-white"][i % 3]}`}>
                <p className="font-semibold">{e.period}</p>
                <h3 className="mt-3 text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] md:text-4xl">{e.title}</h3>
                <p className="mt-auto pt-10 text-lg leading-snug">{e.text}</p>
                <p className="mt-5 font-bold">{e.org}, {e.place}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
