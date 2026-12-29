"use client"

import { Send } from "lucide-react"
import { useState } from "react"
import { profile } from "@/content/portfolio"
import { CopyEmail } from "./copy-email"
import { Rise } from "./motion"

const openers = ["We have a role for you.", "I have a project in mind.", "I just want to say hi."]

/** A message box that opens the visitor's own email app with the text filled in. */
export function Contact() {
  const [text, setText] = useState("")
  const href = `mailto:${profile.email}?subject=${encodeURIComponent("Hello from your website")}&body=${encodeURIComponent(text)}`

  return (
    <section id="contact" data-bar="#3dbfb2" aria-labelledby="contact-title" className="bg-turquoise py-24 md:py-36">
      <div className="shell">
        <h2 id="contact-title" className="display text-[clamp(3.6rem,14vw,14rem)]"><Rise>Ask me</Rise> <Rise>something</Rise></h2>
        <div className="mt-12 grid gap-x-16 gap-y-12 md:mt-16 lg:grid-cols-12">
          <form className="lg:col-span-7" onSubmit={(e) => { e.preventDefault(); window.location.href = href }}>
            <div className="flex flex-wrap gap-2">
              {openers.map((o) => (
                <button key={o} type="button" onClick={() => setText(`Hi Khizar. ${o} `)} className="rounded-2xl bg-white text-ink px-4 py-2.5 font-semibold transition-colors hover:bg-ink hover:text-white">{o}</button>
              ))}
            </div>
            <label htmlFor="message" className="sr-only">Your message</label>
            <textarea id="message" required rows={4} value={text} onChange={(e) => setText(e.target.value)} placeholder="Hi Khizar…" className="mt-3 block w-full resize-y rounded-2xl rounded-br-none bg-white text-ink p-5 text-xl leading-snug placeholder:text-ink/60" />
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <button type="submit" className="inline-flex items-center gap-2.5 bg-ink px-6 py-3.5 text-lg font-bold text-white transition-colors hover:bg-white hover:text-ink">Write the email <Send size={19} aria-hidden="true" /></button>
              <p>Opens in your email app.</p>
            </div>
          </form>
          <div className="text-lg lg:col-span-5">
            <p className="max-w-sm">I’m looking for a full-time role in computer vision or AI agents.</p>
            <a href={`mailto:${profile.email}`} className="link mt-6 inline-block break-all text-2xl font-extrabold tracking-tight">{profile.email}</a>
            <div className="mt-6"><CopyEmail /></div>
            <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 font-bold">
              <li><a className="link" href={profile.github}>GitHub</a></li>
              <li><a className="link" href={profile.linkedin}>LinkedIn</a></li>
              <li><a className="link" href={profile.resume}>Resume</a></li>
              <li><a className="link" href={`tel:${profile.phone.replaceAll(" ", "")}`}>{profile.phone}</a></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
