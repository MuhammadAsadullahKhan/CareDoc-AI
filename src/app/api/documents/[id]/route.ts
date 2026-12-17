import { unavailable } from "@/server/platform/unavailable"

export async function GET() {
  return unavailable()
}
