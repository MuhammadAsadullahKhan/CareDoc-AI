import { test, expect } from "@playwright/test"

test("homepage loads", async ({page}) => {
  expect((await page.goto("/"))?.status()).toBe(200)
})
// Replace each 503 assertion with integration coverage when its handler goes live.
for (const [method, path] of [
  ["POST","session"],["DELETE","session"],["GET","health"],["POST","documents"],
  ["GET","documents/demo"],["POST","documents/demo/chat"],["POST","documents/demo/advance"]
]) {
  test(`${method} ${path} fails closed during setup`, async ({request}) => {
    const res = await request.fetch("/api/" + path, { method })
    expect(res.status()).toBe(503)
    expect(res.headers()["cache-control"]).toContain("no-store")
    expect(await res.json()).toMatchObject({ok:false,error:{code:"CONFIG_MISSING"}})
  })
}
