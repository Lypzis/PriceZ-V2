import {
  buildPresetCalculatorRoutes,
  getCalculatorBySlug,
  getCalculatorPresetById
} from "src/data/calculators"

describe("calculator catalog helpers", () => {
  it("finds calculators and presets by slug/id", () => {
    const amazon = getCalculatorBySlug("amazon")

    expect(amazon?.key).toBe("amazon")
    expect(getCalculatorPresetById(amazon, "electronics")).toEqual({
      id: "electronics",
      feePercent: 8,
      paymentFeePercent: 0,
      adsFeePercent: 0
    })
    expect(getCalculatorPresetById("amazon", "missing")).toBeNull()
  })

  it("builds static routes for preset landing pages", () => {
    expect(buildPresetCalculatorRoutes(["en"])).toContain("/en/calculators/amazon/electronics")
    expect(buildPresetCalculatorRoutes(["pt-br"])).toContain("/pt-br/calculators/etsy/offsiteAds")
  })
})
