"use client"

import { useState } from "react"

const views = [
  { name: "Head", label: "Head circumference" },
  { name: "Abdomen", label: "Abdominal circumference" },
  { name: "Femur", label: "Femur length" },
]

// Fixed speckle, so server and browser draw the same picture.
let seed = 7
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const speckle = Array.from({ length: 620 }, () => {
  const angle = (random() - 0.5) * 1.42
  const depth = 70 + Math.sqrt(random()) * 370
  return { x: +(300 + Math.sin(angle) * depth).toFixed(1), y: +(Math.cos(angle) * depth - 10).toFixed(1), r: +(0.8 + random() * 2.4).toFixed(1), o: +(0.08 + random() * 0.3).toFixed(2) }
})

function Shape({ view, outline = false }: { view: number; outline?: boolean }) {
  const style = outline
    ? { fill: "none", stroke: "#3dbfb2", strokeWidth: 4, pathLength: 1, className: "draw" }
    : { fill: "#fff", fillOpacity: 0.1, stroke: "#fff", strokeOpacity: 0.55, strokeWidth: view === 2 ? 0 : 9 }
  if (view === 0) return <ellipse cx="300" cy="262" rx="132" ry="98" transform="rotate(-12 300 262)" {...style} />
  if (view === 1) return <ellipse cx="300" cy="265" rx="112" ry="104" {...style} />
  return outline
    ? <path d="M212 300 390 232" {...style} />
    : <path d="M205 291c-13 5-12 24 2 25 10 2 18-6 30-10l132-50c14-5 28-3 32-14 5-13-9-24-20-17-10 6-16 11-28 15L225 290c-8 3-13-1-20 1Z" fill="#fff" fillOpacity="0.62" />
}

export function ScanDemo() {
  const [view, setView] = useState(0)
  return (
    <div>
      <svg viewBox="30 30 540 420" className="w-full" role="img" aria-label={`Drawing of an ultrasound scan with the ${views[view].label.toLowerCase()} marked`}>
        <path d="M250 48 Q300 66 350 48 L562 366 Q300 520 38 366Z" fill="#23454e" />
        <clipPath id="fan"><path d="M250 48 Q300 66 350 48 L562 366 Q300 520 38 366Z" /></clipPath>
        <g clipPath="url(#fan)">{speckle.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />)}</g>
        <Shape view={view} />
        {view === 0 && <path d="M196 284 404 240" stroke="#fff" strokeOpacity="0.4" strokeWidth="3" />}
        {view === 1 && <><circle cx="300" cy="322" r="15" fill="#fff" fillOpacity="0.5" /><ellipse cx="268" cy="240" rx="25" ry="16" fill="#17323a" fillOpacity="0.8" /></>}
        <g key={view}><Shape view={view} outline /></g>
      </svg>
      <div className="mt-5 flex flex-wrap gap-2">
        {views.map((v, i) => (
          <button key={v.name} type="button" aria-pressed={view === i} onClick={() => setView(i)} className="border-2 border-white px-5 py-2.5 font-semibold transition-colors hover:bg-white/15 aria-pressed:border-turquoise aria-pressed:bg-turquoise aria-pressed:text-ink">{v.name}</button>
        ))}
      </div>
      <p className="mt-4">{views[view].label}. This is a drawing, not a patient scan.</p>
    </div>
  )
}
