import type { DocView } from "../src/contracts"
// Test only. Never return this from an API.
export const mockDocView: DocView = {
  id: "11111111-1111-4111-8111-111111111111", name: "MOCK - fictional.pdf",
  type: "discharge_summary", language: "en", stage: "parsed", version: 1,
  busy: false, events: [], summary: null, evidence: [], chat: [], error: null
}
