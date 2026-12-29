"use client"

import { useState } from "react"
import { forecast } from "@/content/portfolio"

const LOW = 815
const HIGH = 880
const last = forecast.length - 1
const x = (day: number) => (day / last) * 100
const y = (rate: number) => ((HIGH - rate) / (HIGH - LOW)) * 100
const path = forecast.map((rate, day) => `${day ? "L" : "M"}${x(day).toFixed(2)} ${y(rate).toFixed(2)}`).join("")

/** Predicted price for one load across December, straight from the model's output. */
export function Forecast() {
  const [day, setDay] = useState(last)

  function move(e: React.PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    setDay(Math.min(last, Math.max(0, Math.round(((e.clientX - box.left) / box.width) * last))))
  }

  return (
    <div className="flex h-full flex-col justify-center bg-surface p-5 text-[0.9375rem] sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <p>Predicted rate, Lexington to Fort Wayne</p>
        <p className="tabular-nums"><span className="font-medium">${forecast[day].toFixed(0)}</span> on {day + 1} December 2025</p>
      </div>
      <div
        role="img"
        aria-label="Line chart. The predicted rate rises from $821 on 1 December to $872 on 31 December 2025, with a dip each weekend."
        className="mb-8 mt-6 pl-12 pr-2"
      >
        <div className="relative h-52 touch-pan-y sm:h-72" onPointerMove={move} onPointerLeave={() => setDay(last)}>
          {[820, 840, 860, 880].map((rate) => (
            <div key={rate} className="absolute inset-x-0 border-t border-line" style={{ top: `${y(rate)}%` }}>
              <span className="absolute -left-12 -top-2.5 text-[0.8125rem] leading-5">${rate}</span>
            </div>
          ))}
          {[0, 10, 20, 30].map((d) => (
            <span key={d} className={`absolute top-full mt-2 whitespace-nowrap text-[0.8125rem] leading-5 ${d === 0 ? "" : d === last ? "-translate-x-full" : "-translate-x-1/2"}`} style={{ left: `${x(d)}%` }}>{d + 1} Dec</span>
          ))}
          <div className="absolute inset-y-0 border-l border-soft" style={{ left: `${x(day)}%` }} />
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
            <path d={path} fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent ring-2 ring-surface" style={{ left: `${x(day)}%`, top: `${y(forecast[day])}%` }} />
        </div>
      </div>
    </div>
  )
}
