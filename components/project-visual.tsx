import Image from "next/image"
import type { Project } from "@/content/portfolio"
import { Forecast } from "./forecast"

function Conversation() {
  return (
    <div className="flex h-full flex-col justify-center bg-surface p-6 text-[0.9375rem] leading-snug sm:p-10">
      <div className="mx-auto w-full max-w-sm">
        <div className="mr-8 border border-line bg-bg p-4">
          <p className="font-medium">Data pipeline</p>
          <p className="mt-1">The migration drops one unused column on staging. Should I run it?</p>
          <div className="mt-4 grid grid-cols-2 divide-x divide-line border-t border-line pt-3 text-center font-medium">
            <span>Run it</span><span>Skip it</span>
          </div>
        </div>
        <p className="ml-auto mt-3 w-fit bg-ink px-4 py-2 text-bg">Run it</p>
        <p className="mr-8 mt-3 w-fit border border-line bg-bg px-4 py-2">Done. Staging is up to date.</p>
        <p className="label mt-6 text-ink">Example conversation</p>
      </div>
    </div>
  )
}

export function ProjectVisual({ project, sizes, priority = false }: { project: Project; sizes: string; priority?: boolean }) {
  if (project.figure === "conversation") return <Conversation />
  if (project.figure === "forecast") return <Forecast />
  if (!project.image) return null
  const { src, alt, width, height } = project.image
  return (
    <Image
      src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority}
      className="h-full w-full object-cover object-left-top grayscale transition duration-700 ease-out group-hover:scale-[1.02] group-hover:grayscale-0"
    />
  )
}
