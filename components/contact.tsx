import { profile } from "@/content/portfolio"
import { CopyEmail } from "./copy-email"
import { SocialIcons } from "./icons"
import { Reveal } from "./motion"

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-28 md:py-44">
      <Reveal className="shell">
        <h2 id="contact-title" className="display max-w-[11ch] text-[clamp(3rem,9.5vw,8.5rem)]">Let’s build something meaningful.</h2>
        <div className="mt-14 grid gap-x-10 gap-y-8 md:mt-20 lg:grid-cols-12">
          <p className="max-w-sm text-lg text-soft lg:col-span-4">
            If you’re hiring, or have a problem that could use computer vision or an AI agent, I’d like to hear about it.
          </p>
          <div className="lg:col-span-8">
            <a href={`mailto:${profile.email}`} className="link link-on text-[clamp(1.25rem,3.6vw,2.75rem)] font-medium tracking-[-0.03em]">{profile.email}</a>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <CopyEmail />
              <a href={`tel:${profile.phone.replaceAll(" ", "")}`} className="link">{profile.phone}</a>
              <div className="ml-3"><SocialIcons /></div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
