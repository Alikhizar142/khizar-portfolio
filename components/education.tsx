import { education } from "@/content/portfolio"
import { Reveal, Rise } from "./motion"

// A 24-point rosette.
const rosette = Array.from({ length: 48 }, (_, i) => {
  const r = i % 2 ? 88 : 99
  const a = (i / 48) * Math.PI * 2
  return `${(100 + Math.cos(a) * r).toFixed(1)},${(100 + Math.sin(a) * r).toFixed(1)}`
}).join(" ")

export function Education() {
  const [degree] = education
  return (
    <section id="education" data-bar="#17323a" data-dark="true" aria-labelledby="education-title" className="overflow-hidden bg-ink py-24 text-white md:py-32">
      <div className="shell">
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 id="education-title" className="display text-[clamp(2.6rem,5.6vw,5.4rem)]"><Rise>Third overall,</Rise> <Rise>five bronze medals</Rise></h2>
            <p className="mt-8 text-2xl font-bold leading-tight tracking-tight">{degree.title}</p>
            <p className="mt-2 text-lg">{degree.org}, {degree.place}, {degree.period}. GPA 3.51 / 4.0.</p>
            <p className="mt-2 text-lg">
              Dean’s List in {degree.deansList}.{" "}
              {degree.source && <a href={degree.source.href} className="link inline-block font-bold">{degree.source.label}</a>}
            </p>
          </div>
          <Reveal className="mx-auto w-56 md:w-72 lg:col-span-4 lg:w-full lg:max-w-80">
            <svg viewBox="0 0 200 200" className="w-full transition-transform duration-500 ease-out hover:rotate-12" role="img" aria-label="3rd position in the overall degree">
              <polygon points={rosette} fill="#3dbfb2" />
              <circle cx="100" cy="100" r="76" fill="none" stroke="#17323a" strokeWidth="2.5" />
              <g fill="#17323a" textAnchor="middle" fontWeight="800">
                <text x="100" y="112" fontSize="58" letterSpacing="-3">3rd</text>
                <text x="100" y="135" fontSize="15">position overall</text>
              </g>
            </svg>
          </Reveal>
        </div>
        <ul aria-label="Bronze medals by semester" className="mt-16 flex flex-wrap justify-center gap-x-4 gap-y-8 md:mt-20 md:flex-nowrap md:gap-x-8">
          {degree.medals?.map((medal, i) => {
            const [term, year] = medal.split(" ")
            return (
              <li key={medal} className="w-[29%] md:w-1/5">
                <Reveal delay={i * 0.08}>
                  <svg viewBox="0 0 160 230" className="w-full origin-top transition-transform duration-500 ease-out hover:rotate-6" role="img" aria-label={`Bronze medal, ${medal}`}>
                    <path d="M28 0H68L100 92H60Z" fill="#ffffff" />
                    <path d="M132 0H92L60 92H100Z" fill="#3dbfb2" />
                    <circle cx="80" cy="154" r="74" fill="#d58a4c" />
                    <circle cx="80" cy="154" r="62" fill="none" stroke="#17323a" strokeWidth="2.5" />
                    <g fill="#17323a" textAnchor="middle" fontWeight="800">
                      <text x="80" y="128" fontSize="15">Bronze</text>
                      <text x="80" y="167" fontSize="40" letterSpacing="-2">{year}</text>
                      <text x="80" y="191" fontSize="18">{term}</text>
                    </g>
                  </svg>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
