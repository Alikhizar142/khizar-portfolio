"use client"

import { useEffect, useRef } from "react"

type Props = React.ComponentProps<"section">

/** A section that stays put while the next one slides over it. Tall sections scroll to their end first. */
export function StackSection({ style, className = "", ...props }: Props) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const place = () => { el.style.top = `${Math.min(0, window.innerHeight - el.offsetHeight)}px` }
    const observer = new ResizeObserver(place)
    observer.observe(el)
    window.addEventListener("resize", place)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", place)
    }
  }, [])
  return <section ref={ref} style={style} className={`motion-safe:sticky ${className}`} {...props} />
}
