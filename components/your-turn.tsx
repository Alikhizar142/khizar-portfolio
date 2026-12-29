"use client"

import { Camera, Download } from "lucide-react"
import { useCallback, useEffect, useRef, useState } from "react"
import { modes, print, SIZE, type Mode } from "@/lib/print"
import { Rise } from "./motion"

type Status = "portrait" | "asking" | "live" | "blocked"

export function YourTurn() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const stream = useRef<MediaStream | null>(null)
  const section = useRef<HTMLElement>(null)
  const [mode, setMode] = useState<Mode>("Dots")
  const [status, setStatus] = useState<Status>("portrait")

  const stop = useCallback(() => {
    stream.current?.getTracks().forEach((t) => t.stop())
    stream.current = null
    setStatus((s) => (s === "live" ? "portrait" : s))
  }, [])

  // Until the camera is on, the print shows Khizar's portrait.
  useEffect(() => {
    if (status === "live") return
    let current = true
    const image = new Image()
    image.src = "/portrait.webp"
    image.decode().then(() => {
      if (current && canvas.current) print(canvas.current, document.createElement("canvas"), image, image.naturalWidth, image.naturalHeight, mode, false)
    }).catch(() => {})
    return () => { current = false }
  }, [mode, status])

  useEffect(() => {
    if (status !== "live") return
    const work = document.createElement("canvas")
    let frame = 0
    let last = 0
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw)
      const v = video.current
      if (now - last < 40 || !v?.videoWidth || !canvas.current) return
      last = now
      print(canvas.current, work, v, v.videoWidth, v.videoHeight, mode, true)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [mode, status])

  // The camera never stays on out of sight.
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (!e.isIntersecting) stop() })
    if (section.current) observer.observe(section.current)
    return () => { observer.disconnect(); stream.current?.getTracks().forEach((t) => t.stop()) }
  }, [stop])

  async function start() {
    setStatus("asking")
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 } }, audio: false })
      if (!video.current) return stop()
      video.current.srcObject = stream.current
      await video.current.play()
      setStatus("live")
    } catch {
      stream.current?.getTracks().forEach((t) => t.stop())
      stream.current = null
      setStatus("blocked")
    }
  }

  function save() {
    canvas.current?.toBlob((blob) => {
      if (!blob) return
      const link = document.createElement("a")
      link.href = URL.createObjectURL(blob)
      link.download = `print-${mode.toLowerCase()}.png`
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 1000)
    })
  }

  const live = status === "live"
  return (
    <section ref={section} id="your-turn" data-bar="#cdeae4" data-nav="" aria-labelledby="your-turn-title" className="bg-aqua py-24 md:py-32">
      <div className="shell grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="your-turn-title" className="display text-[clamp(3.4rem,9vw,8rem)]"><Rise>Your turn</Rise></h2>
          <p className="mt-7 max-w-md text-xl font-bold leading-snug md:text-2xl">Turn on your camera and get the same treatment as my portrait.</p>
          <p className="mt-4 max-w-md text-lg">The video stays in your browser. Nothing is recorded or sent.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button type="button" onClick={live ? stop : start} disabled={status === "asking"} className="inline-flex items-center gap-2.5 border-2 border-ink bg-ink px-6 py-3.5 text-lg font-bold text-white transition-colors hover:border-signal hover:bg-signal disabled:opacity-60">
              <Camera size={20} aria-hidden="true" /> {live ? "Turn camera off" : status === "asking" ? "Waiting for permission" : "Turn camera on"}
            </button>
            {live && (
              <button type="button" onClick={save} className="inline-flex items-center gap-2.5 border-2 border-ink px-6 py-3.5 text-lg font-bold transition-colors hover:bg-ink hover:text-white">
                <Download size={20} aria-hidden="true" /> Save picture
              </button>
            )}
          </div>
          <p role="status" className="mt-4 min-h-14 max-w-md">{status === "blocked" && "I couldn’t open your camera. Allow it in your browser’s site settings, then try again."}</p>
        </div>
        <div className="lg:col-span-7">
          <video ref={video} muted playsInline className="hidden" />
          <canvas ref={canvas} width={SIZE} height={SIZE} role="img" aria-label={live ? `Your camera, drawn as ${mode.toLowerCase()}` : `Portrait of Khizar Ali, drawn as ${mode.toLowerCase()}`} className="mx-auto aspect-square w-full max-w-[min(100%,64svh)] bg-white" />
          <div className="mx-auto mt-3 grid max-w-[min(100%,64svh)] grid-cols-3 gap-3" role="group" aria-label="Print style">
            {modes.map((x) => (
              <button key={x} type="button" aria-pressed={mode === x} onClick={() => setMode(x)} className="border-2 border-ink py-3 text-lg font-bold transition-colors hover:bg-white aria-pressed:bg-ink aria-pressed:text-white">{x}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
