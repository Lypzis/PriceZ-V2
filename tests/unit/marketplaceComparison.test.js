import { buildMarketplaceComparison, sortMarketplaceComparisonEntries } from "src/utils/marketplaceComparison"

describe("marketplaceComparison", () => {
  it("builds comparison rows from platform presets", () => {
    const rows = buildMarketplaceComparison({
      salePrice: 50,
      cost: 20,
      shipping: 5,
      selectedPresetIds: {
        amazon: "electronics",
        etsy: "standard"
      }
    })

    const amazon = rows.find((row) => row.calculator.slug === "amazon")
    const etsy = rows.find((row) => row.calculator.slug === "etsy")

    expect(amazon?.preset.id).toBe("electronics")
    expect(amazon?.metrics.realizedProfit).toBeCloseTo(21, 4)
    expect(etsy?.preset.id).toBe("standard")
    expect(etsy?.metrics.totalFeesValue).toBeCloseTo(4.75, 4)
  })

  it("sorts comparison rows by profit, margin, and lowest fees", () => {
    const rows = buildMarketplaceComparison({
      salePrice: 50,
      cost: 20,
      shipping: 5,
      selectedPresetIds: {
        amazon: "general",
        "mercado-livre": "premiumAds",
        shopify: "advanced"
      }
    })

    expect(sortMarketplaceComparisonEntries(rows, "profit")[0].calculator.slug).toBe("shopify")
    expect(sortMarketplaceComparisonEntries(rows, "margin")[0].calculator.slug).toBe("shopify")
    expect(sortMarketplaceComparisonEntries(rows, "fees")[0].calculator.slug).toBe("shopify")
  })
})
