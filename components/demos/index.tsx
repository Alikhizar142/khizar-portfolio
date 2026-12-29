import { ConversationDemo } from "./conversation"
import { ForecastDemo } from "./forecast"
import { ScanDemo } from "./scan"
import { TemperatureDemo } from "./temperature"

const demos: Record<string, React.ComponentType> = {
  fetovision: ScanDemo,
  "cold-chain-copilot": TemperatureDemo,
  askback: ConversationDemo,
  "freight-rate-prediction": ForecastDemo,
}

export function Demo({ slug }: { slug: string }) {
  const Component = demos[slug]
  return Component ? <Component /> : null
}
