"use client"

import { useState } from "react"

// The same thresholds and actions as risk_assessment.py in the project.
function check(t: number) {
  if (t >= 2 && t <= 8) return { level: "In range", action: "Nothing to do. The load is inside 2 to 8 °C.", source: "SOP-CC-001", bad: false }
  if (t >= -2 && t <= 15)
    return { level: "Action required", action: "Check the door seals and set-point within 15 minutes. Escalate if it stays out of range for more than 30.", source: "SOP-CC-001, section 3", bad: false }
  return { level: "Critical", action: "Stop within 20 minutes and put the load on quarantine hold. For pharma, tell the customer within 4 hours.", source: "SOP-CC-001, section 4", bad: true }
}

const MIN = -10, MAX = 30
const at = (t: number) => ((t - MIN) / (MAX - MIN)) * 100

export function TemperatureDemo() {
  const [temp, setTemp] = useState(18)
  const result = check(temp)
  return (
    <div>
      <label htmlFor="temp" className="text-lg font-semibold">Drag the truck’s temperature</label>
      <p className="display mt-2 text-[clamp(6rem,17vw,13rem)] tabular-nums" aria-hidden="true">{temp}°</p>
      <div className="relative mt-4">
        <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 bg-white">
          <div className="absolute inset-y-0 bg-ink/25" style={{ left: `${at(-2)}%`, right: `${100 - at(15)}%` }} />
          <div className="absolute inset-y-0 bg-turquoise" style={{ left: `${at(2)}%`, right: `${100 - at(8)}%` }} />
        </div>
        <input
          id="temp" type="range" min={MIN} max={MAX} value={temp} onChange={(e) => setTemp(+e.target.value)}
          aria-valuetext={`${temp} degrees Celsius, ${result.level}`}
          className="relative block h-12 w-full cursor-grab appearance-none bg-transparent active:cursor-grabbing [&::-moz-range-thumb]:h-11 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-none [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-ink [&::-webkit-slider-thumb]:h-11 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-ink"
        />
      </div>
      <div aria-hidden="true" className="relative h-6 text-sm font-semibold">
        <span className="absolute -translate-x-1/2" style={{ left: `${at(5)}%` }}>2 to 8 °C</span>
      </div>
      <div className={`mt-5 min-h-44 p-6 transition-colors sm:min-h-40 ${result.bad ? "bg-coral" : "bg-white"}`}>
        <p className="text-2xl font-extrabold tracking-tight">{result.level}</p>
        <p className="mt-2 text-lg leading-snug">{result.action}</p>
        <p className="mt-3 text-sm">Rule from {result.source}</p>
      </div>
    </div>
  )
}
