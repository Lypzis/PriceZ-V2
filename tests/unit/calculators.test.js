import {
  buildPresetSlug,
  buildPresetCalculatorRoutes,
  getCalculatorBySlug,
  getCalculatorPresetById,
  getCalculatorPresetSlug,
  resolveCalculatorPreset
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

  it("builds normalized public preset slugs", () => {
    expect(buildPresetSlug("adsBoost")).toBe("ads-boost")
    expect(getCalculatorPresetSlug("amazon", "adsBoost")).toBe("ads-boost")
    expect(getCalculatorPresetSlug("etsy", "offsiteAds")).toBe("offsite-ads")
  })

  it("resolves legacy preset route variants to the canonical preset", () => {
    expect(resolveCalculatorPreset("amazon", "adsBoost")?.id).toBe("adsBoost")
    expect(resolveCalculatorPreset("amazon", "adsboost")?.id).toBe("adsBoost")
    expect(resolveCalculatorPreset("amazon", "ads-boost")?.id).toBe("adsBoost")
  })

  it("builds static routes for preset landing pages", () => {
    expect(buildPresetCalculatorRoutes(["en"])).toContain("/en/calculators/amazon/electronics")
    expect(buildPresetCalculatorRoutes(["pt-br"])).toContain("/pt-br/calculators/etsy/offsite-ads")
    expect(buildPresetCalculatorRoutes(["en"])).toContain("/en/calculators/amazon/ads-boost")
  })
})
