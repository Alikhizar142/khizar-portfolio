"use client"

import { Check, Copy } from "lucide-react"
import { useState } from "react"
import { profile } from "@/content/portfolio"

export function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle")

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setState("copied")
    } catch {
      setState("failed")
    }
    setTimeout(() => setState("idle"), 2000)
  }

  return (
    <button type="button" onClick={copy} className="inline-flex items-center gap-2 border-2 border-ink px-5 py-3 font-semibold transition-colors hover:bg-ink hover:text-white">
      {state === "copied" ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Couldn’t copy" : "Copy email"}</span>
    </button>
  )
}
