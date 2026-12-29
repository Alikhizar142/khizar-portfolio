import { ArrowDown, ArrowDownToLine } from "lucide-react"
import { profile } from "@/content/portfolio"
import { SocialIcons } from "./icons"
import { PortraitLens } from "./portrait-lens"

function Line({ children, i }: { children: React.ReactNode; i: number }) {
  return <span className="line"><span style={{ "--i": i } as React.CSSProperties}>{children}</span></span>
}

export function Hero() {
  return (
    <section className="shell grid gap-x-10 gap-y-12 pb-24 pt-14 md:pt-20 lg:grid-cols-12 lg:pb-36">
      <div className="lg:col-span-8 lg:flex lg:flex-col">
        <p className="flex items-center gap-2.5 text-[0.9375rem]">
          <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
          {profile.availability}
        </p>
        <h1 className="display mt-8 text-[clamp(2.6rem,7.1vw,6.4rem)]">
          <Line i={0}>Hi, I’m Khizar Ali.</Line>
          <Line i={1}>I build intelligent</Line>
          <Line i={2}>software.</Line>
        </h1>
        <div className="mt-10 lg:mt-auto lg:pt-16">
          <p className="max-w-[34rem] text-lg text-soft md:text-xl md:leading-relaxed">{profile.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-4">
            <a href="#work" className="group inline-flex items-center gap-2 rounded-sm bg-ink px-5 py-3 font-medium text-bg transition-colors hover:bg-accent">
              View My Work
              <ArrowDown size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a href={profile.resume} download className="inline-flex items-center gap-2 rounded-sm border border-line px-5 py-3 font-medium transition-colors hover:border-ink">
              Download Resume
              <ArrowDownToLine size={17} aria-hidden="true" />
            </a>
            <div className="ml-3"><SocialIcons /></div>
          </div>
        </div>
      </div>
      <div className="max-w-[17rem] sm:max-w-xs lg:col-span-4 lg:mt-24 lg:max-w-none">
        <PortraitLens />
      </div>
    </section>
  )
}
