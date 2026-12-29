import Image from "next/image"
import { about } from "@/content/portfolio"
import { Reveal } from "./motion"

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line py-24 md:py-36">
      <div className="shell grid gap-x-10 gap-y-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <h2 id="about-title" className="text-2xl font-medium tracking-tight">About me</h2>
          <div className="relative mt-8 aspect-square max-w-[15rem] overflow-hidden bg-surface">
            <Image src="/portrait.webp" alt="Khizar Ali" fill sizes="240px" className="object-cover object-[50%_18%] grayscale" />
          </div>
        </Reveal>
        <Reveal className="lg:col-span-8" delay={0.08}>
          <p className="text-3xl font-medium leading-[1.12] tracking-[-0.03em] text-balance md:text-5xl">{about.lead}</p>
          <div className="mt-10 grid gap-x-10 gap-y-5 text-lg text-soft md:grid-cols-2">
            {about.body.map((p) => <p key={p}>{p}</p>)}
          </div>
          <dl className="mt-14 border-b border-line">
            {about.facts.map((f) => (
              <div key={f.label} className="grid gap-x-10 border-t border-line py-4 sm:grid-cols-[11rem_1fr]">
                <dt className="text-soft">{f.label}</dt><dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
