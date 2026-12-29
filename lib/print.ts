// Turns a square picture into one of three graphic prints. Everything runs on the visitor's device.

export const SIZE = 720
export const modes = ["Dots", "Edges", "Blocks"] as const
export type Mode = (typeof modes)[number]

const INK = "#17323a"
const PAPER = "#f4eadb"
const BLOCKS = [INK, "#17706b", "#f08a5d", "#cdeae4", "#ffffff"]
const GRID: Record<Mode, number> = { Dots: 90, Edges: 240, Blocks: 48 }

/** Draws the source, centred and cropped to a square, and returns its brightness from 0 to 1. */
function brightness(work: HTMLCanvasElement, source: CanvasImageSource, w: number, h: number, mirror: boolean, n: number) {
  work.width = work.height = n
  const ctx = work.getContext("2d", { willReadFrequently: true })!
  ctx.fillStyle = "#fff"
  ctx.fillRect(0, 0, n, n)
  if (mirror) { ctx.translate(n, 0); ctx.scale(-1, 1) }
  const side = Math.min(w, h)
  // Portrait pictures keep the top of the frame, where the face is.
  ctx.drawImage(source, (w - side) / 2, h > w ? (h - side) * 0.15 : 0, side, side, 0, 0, n, n)
  const { data } = ctx.getImageData(0, 0, n, n)
  const out = new Float32Array(n * n)
  for (let i = 0; i < out.length; i++) out[i] = (data[i * 4] * 0.299 + data[i * 4 + 1] * 0.587 + data[i * 4 + 2] * 0.114) / 255
  return out
}

export function print(target: HTMLCanvasElement, work: HTMLCanvasElement, source: CanvasImageSource, w: number, h: number, mode: Mode, mirror: boolean) {
  const n = GRID[mode]
  const g = brightness(work, source, w, h, mirror, n)
  const ctx = target.getContext("2d")!
  const cell = SIZE / n
  ctx.fillStyle = mode === "Edges" ? INK : PAPER
  ctx.fillRect(0, 0, SIZE, SIZE)

  if (mode === "Dots") {
    ctx.fillStyle = INK
    ctx.beginPath()
    for (let y = 0; y < n; y++) for (let x = y % 2; x < n; x += 2) {
      const r = cell * 1.05 * Math.sqrt(1 - Math.min(1, g[y * n + x] * 1.12 + 0.08))
      if (r < 0.7) continue
      const cx = (x + 0.5) * cell, cy = (y + 0.5) * cell
      ctx.moveTo(cx + r, cy)
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
    }
    ctx.fill()
  } else if (mode === "Blocks") {
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      ctx.fillStyle = BLOCKS[Math.min(4, Math.floor(g[y * n + x] * 5))]
      ctx.fillRect(x * cell, y * cell, cell + 0.5, cell + 0.5)
    }
  } else {
    // Sobel edge detection.
    ctx.fillStyle = PAPER
    for (let y = 1; y < n - 1; y++) for (let x = 1; x < n - 1; x++) {
      const at = (dx: number, dy: number) => g[(y + dy) * n + x + dx]
      const gx = at(1, -1) + 2 * at(1, 0) + at(1, 1) - at(-1, -1) - 2 * at(-1, 0) - at(-1, 1)
      const gy = at(-1, 1) + 2 * at(0, 1) + at(1, 1) - at(-1, -1) - 2 * at(0, -1) - at(1, -1)
      const strength = Math.hypot(gx, gy)
      if (strength < 0.22) continue
      ctx.globalAlpha = Math.min(1, strength * 1.2)
      ctx.fillRect(x * cell, y * cell, cell, cell)
    }
    ctx.globalAlpha = 1
  }
}
