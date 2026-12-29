"use client"

import Image from "next/image"
import { useRef } from "react"

/**
 * The portrait, with a window that shows the same photo after Sobel edge
 * detection. The window follows the pointer.
 */
export function PortraitLens() {
  const ref = useRef<HTMLDivElement>(null)

  function move(e: React.PointerEvent) {
    const el = ref.current
    if (!el) return
    const box = el.getBoundingClientRect()
    const clamp = (v: number) => Math.min(80, Math.max(20, v))
    el.style.setProperty("--x", `${clamp(((e.clientX - box.left) / box.width) * 100)}%`)
    el.style.setProperty("--y", `${clamp(((e.clientY - box.top) / box.height) * 100)}%`)
  }

  const size = "(max-width: 1024px) 70vw, 420px"
  return (
    <figure>
      <div ref={ref} onPointerMove={move} className="relative aspect-[437/541] touch-pan-y overflow-hidden bg-surface [--x:72%] [--y:70%]">
        <Image src="/portrait.webp" alt="Portrait of Khizar Ali" fill priority sizes={size} className="object-cover grayscale" />
        <div className="absolute inset-0 dark:invert" style={{ clipPath: "inset(calc(var(--y) - 17%) calc(80% - var(--x)) calc(83% - var(--y)) calc(var(--x) - 20%))" }}>
          <Image src="/portrait-edges.webp" alt="" fill priority sizes={size} className="object-cover" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute border border-accent" style={{ left: "calc(var(--x) - 20%)", top: "calc(var(--y) - 17%)", width: "40%", height: "34%" }} />
      </div>
      <figcaption className="label mt-3">What an edge detector sees</figcaption>
    </figure>
  )
}
