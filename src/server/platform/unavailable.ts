import "server-only"
import type { Result } from "@/contracts"

export function unavailable() {
  const body: Result<never> = {
    ok: false,
    error: { code: "CONFIG_MISSING", message: "Service unavailable during setup.", retryable: false }
  }
  return Response.json(body, { status: 503, headers: { "Cache-Control": "no-store" } })
}
