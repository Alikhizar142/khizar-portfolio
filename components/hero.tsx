"use client"

import { useMotionTemplate, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react"
import * as m from "motion/react-m"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { profile } from "@/content/portfolio"

// The detection box, as a share of the portrait.
const box = { left: 0.27, top: 0.16, right: 0.2, bottom: 0.36 }
const pct = (v: number) => `${v * 100}%`
const width = 1 - box.left - box.right
const height = 1 - box.top - box.bottom
const spring = { stiffness: 260, damping: 30 }

/** On scroll, the box around the face grows until it fills the screen and becomes the first project. */
export function Hero() {
  const track = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const face = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] })
  const grow = useTransform(scrollYProgress, [0.08, 0.85], [1, 0], { clamp: true })
  const portrait = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState("AI engineer")

  // With a mouse, the box follows the pointer and shows the real photo underneath.
  const left = useSpring(box.left, spring)
  const top = useSpring(box.top, spring)
  const aim = (x: number, y: number) => {
    left.set(x)
    top.set(y)
    setLabel(y > 0.4 ? "White shirt" : "AI engineer")
  }
  const home = () => aim(box.left, box.top)
  function follow(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || !portrait.current || scrollYProgress.get() > 0.01) return
    const p = portrait.current.getBoundingClientRect()
    if (e.clientX < p.left) return home()
    const within = (v: number, max: number) => Math.min(max, Math.max(0, v))
    aim(within((e.clientX - p.left) / p.width - width / 2, 1 - width), within((e.clientY - p.top) / p.height - height / 2, 1 - height))
  }
  useMotionValueEvent(scrollYProgress, "change", (v) => { if (v > 0.01 && left.get() !== box.left) home() })
  const boxLeft = useTransform(() => pct(left.get()))
  const boxTop = useTransform(() => pct(top.get()))
  const photo = useTransform(() => `inset(${pct(top.get())} ${pct(1 - width - left.get())} ${pct(1 - height - top.get())} ${pct(left.get())})`)

  const inset = [useMotionValue(0), useMotionValue(0), useMotionValue(0), useMotionValue(0)]

  useEffect(() => {
    const measure = () => {
      if (!stage.current || !face.current) return
      const s = stage.current.getBoundingClientRect()
      const f = face.current.getBoundingClientRect()
      ;[f.top - s.top, s.right - f.right, s.bottom - f.bottom, f.left - s.left].forEach((v, i) => inset[i].set(Math.max(0, v)))
    }
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const side = inset.map((v) => {
    // Hooks run in a fixed order: the array always has four entries.
    // eslint-disable-next-line react-hooks/rules-of-hooks
    return useTransform(() => v.get() * grow.get() ** 2)
  })
  const clipPath = useMotionTemplate`inset(${side[0]}px ${side[1]}px ${side[2]}px ${side[3]}px)`
  // Functions, not ranges: Motion hands ranged opacity to the browser, which drops it outside the range.
  const ramp = (from: number, to: number) => Math.min(1, Math.max(0, (scrollYProgress.get() - from) / (to - from)))
  const opacity = useTransform(() => ramp(0.01, 0.12))
  const title = useTransform(() => ramp(0.6, 0.82))

  return (
    <section ref={track} data-bar="#f4eadb" data-nav="" aria-label="Introduction" className="relative bg-sand motion-safe:h-[210svh]">
      <div aria-hidden="true" data-bar="#17323a" data-dark="true" data-nav="projects" className="pointer-events-none absolute inset-x-0 bottom-0 top-[90svh] motion-reduce:hidden" />
      <div ref={stage} onPointerMove={follow} onPointerLeave={home} className="sticky top-0 h-svh min-h-[38rem] overflow-hidden motion-reduce:relative">
        <div className="shell relative flex h-full flex-col pt-20 lg:justify-center lg:pt-16">
          <div ref={portrait} className="absolute bottom-0 right-[-14%] aspect-[437/541] h-[52%] sm:right-0 lg:right-[4.5vw] lg:h-[84%]">
            <Image src="/portrait-halftone.webp" alt="" fill priority sizes="(max-width: 1024px) 80vw, 45vw" className="object-contain object-bottom" />
            <div ref={face} className="absolute" style={{ left: pct(box.left), top: pct(box.top), right: pct(box.right), bottom: pct(box.bottom) }} />
            <m.div className="absolute inset-0" style={{ clipPath: photo }}>
              <Image src="/portrait.webp" alt="Portrait of Khizar Ali" fill priority sizes="(max-width: 1024px) 80vw, 45vw" className="object-contain object-bottom" />
            </m.div>
            <m.div aria-hidden="true" className="absolute border-[3px] border-ink" style={{ left: boxLeft, top: boxTop, width: pct(width), height: pct(height) }}>
              <span className="absolute bottom-full left-[-3px] whitespace-nowrap bg-ink px-2 py-0.5 text-sm font-semibold text-white">{label}</span>
            </m.div>
          </div>
          <div className="relative">
            <h1 className="display text-[clamp(4.4rem,22vw,7rem)] lg:text-[min(15.5vw,29svh)]">Khizar<br />Ali</h1>
          </div>
          <div className="relative mt-5 max-w-[27rem] lg:mt-8">
            <p className="text-lg font-bold leading-snug lg:text-2xl">{profile.tagline}</p>
            <p className="mt-2 font-medium">{profile.availability}, from {profile.location}</p>
          </div>
        </div>
        <m.div aria-hidden="true" style={{ clipPath, opacity }} className="absolute inset-0 flex items-center bg-night text-white motion-reduce:hidden">
          <m.p style={{ opacity: title }} className="shell display text-[clamp(3rem,11vw,10rem)]">Things I’ve built</m.p>
        </m.div>
      </div>
    </section>
  )
}
