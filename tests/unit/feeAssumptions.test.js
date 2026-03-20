import { feeAssumptions, getFeeAssumptionBySlug } from "src/data/feeAssumptions"

describe("feeAssumptions", () => {
  it("provides one reviewed entry for each supported marketplace", () => {
    expect(feeAssumptions).toHaveLength(5)
    expect(feeAssumptions.every((entry) => entry.slug && entry.lastReviewed)).toBe(true)
  })

  it("looks up entries by marketplace slug", () => {
    expect(getFeeAssumptionBySlug("amazon")).toEqual({
      slug: "amazon",
      lastReviewed: "2026-03-19"
    })

    expect(getFeeAssumptionBySlug("unknown")).toBeNull()
  })
})
