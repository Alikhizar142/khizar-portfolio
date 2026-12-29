import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Experience } from "@/components/experience"
import { Expertise } from "@/components/expertise"
import { Hero } from "@/components/hero"
import { Work } from "@/components/work"

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Work />
      <About />
      <Expertise />
      <Experience />
      <Contact />
    </main>
  )
}
