import { test, expect } from "vitest"
import { AdvanceRequest, ChatRequest, DocView, Claim } from "../../src/contracts"
import { mockDocView } from "../mockDocView"

test("parsed view hides summary and rejects internal fields", () => {
  expect(DocView.parse(mockDocView)).toEqual(mockDocView)
  expect(DocView.safeParse({ ...mockDocView, token: "private" }).success).toBe(false)
})
test("rejects owner injection and invalid versions", () => {
  expect(AdvanceRequest.safeParse({ expectedVersion: 1, owner: "x" }).success).toBe(false)
  expect(AdvanceRequest.safeParse({ expectedVersion: 0 }).success).toBe(false)
})
test("question boundary", () => {
  const requestId = mockDocView.id
  for (const n of [0,600,601]) {
    expect(ChatRequest.safeParse({ requestId, question: "x".repeat(n) }).success).toBe(n === 600)
  }
})
test("source matches require evidence", () => {
  expect(Claim.safeParse({ id: "a", value: "sample", simplified: null,
    status: "source_matched", evidenceIds: [], reason: null }).success).toBe(false)
})
