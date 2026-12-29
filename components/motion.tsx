"use client"

import { domAnimation, LazyMotion, MotionConfig } from "motion/react"
import * as m from "motion/react-m"

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}

/** Fades content up once, as it scrolls into view. */
export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <m.div
      className={`reveal ${className}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </m.div>
  )
}

/** A heading that rises from behind an edge, once. */
export function Rise({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <m.span
      className={`-mb-[0.18em] block overflow-hidden pb-[0.18em] ${className}`}
      initial="below" whileInView="up" viewport={{ once: true, margin: "0px 0px -8% 0px" }}
    >
      <m.span className="reveal block" variants={{ below: { y: "105%" }, up: { y: 0 } }} transition={{ duration: 0.75, ease: [0.2, 0.7, 0.2, 1] }}>
        {children}
      </m.span>
    </m.span>
  )
}
