import { buildComparisonShareQuery, hasComparisonShareQuery, parseComparisonShareState } from "src/utils/comparisonShare"

describe("comparisonShare", () => {
  it("builds a share query with the comparison inputs and presets", () => {
    const query = buildComparisonShareQuery({
      salePrice: 50,
      productCost: 20,
      shipping: 5,
      sortBy: "margin",
      selectedPresetIds: {
        amazon: "electronics",
        etsy: "offsiteAds"
      }
    })

    expect(query).toEqual({
      price: "50",
      cost: "20",
      ship: "5",
      sort: "margin",
      preset_amazon: "electronics",
      preset_etsy: "offsiteAds"
    })
  })

  it("parses a shared comparison state from query params", () => {
    const state = parseComparisonShareState({
      query: {
        price: "50",
        cost: "20",
        ship: "5",
        sort: "fees",
        preset_amazon: "electronics",
        preset_etsy: "offsiteAds",
        preset_shopee: "non-existent"
      }
    })

    expect(state?.formState).toEqual({
      salePrice: 50,
      productCost: 20,
      shipping: 5
    })
    expect(state?.sortBy).toBe("fees")
    expect(state?.selectedPresetIds.amazon).toBe("electronics")
    expect(state?.selectedPresetIds.etsy).toBe("offsiteAds")
    expect(state?.selectedPresetIds.shopee).toBe("standard")
  })

  it("detects when a route contains shared comparison state", () => {
    expect(hasComparisonShareQuery({})).toBe(false)
    expect(hasComparisonShareQuery({ price: "50" })).toBe(true)
  })
})
