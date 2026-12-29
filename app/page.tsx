import { Contact } from "@/components/contact"
import { Education } from "@/components/education"
import { Experience } from "@/components/experience"
import { Hero } from "@/components/hero"
import { MoreProjects, Projects } from "@/components/projects"
import { Skills } from "@/components/skills"
import { YourTurn } from "@/components/your-turn"

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Projects />
      <MoreProjects />
      <Experience />
      <YourTurn />
      <Skills />
      <Education />
      <Contact />
    </main>
  )
}
