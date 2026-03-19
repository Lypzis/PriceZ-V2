import { buildBundlePricingScenario, normalizeBundleItems } from "src/utils/bundlePricing"

describe("bundlePricing", () => {
  it("builds a bundle pricing scenario from line items and shared fees", () => {
    const scenario = buildBundlePricingScenario({
      items: [
        { id: "item-a", name: "Item A", unitCost: 12, quantity: 2 },
        { id: "item-b", name: "Item B", unitCost: 8, quantity: 1 }
      ],
      shipping: 5,
      desiredProfit: 10,
      feePercent: 15
    })

    expect(scenario.bundleSubtotalCost).toBe(32)
    expect(scenario.totalUnits).toBe(3)
    expect(scenario.totalCostWithShipping).toBe(37)
    expect(scenario.metrics.recommendedPrice).toBeCloseTo(55.29, 2)
    expect(scenario.metrics.realizedProfit).toBeCloseTo(10, 2)
    expect(scenario.effectiveUnitPrice).toBeCloseTo(18.43, 2)
  })

  it("normalizes bundle items and drops empty rows", () => {
    const items = normalizeBundleItems([
      { id: "1", name: "  ", unitCost: "", quantity: "" },
      { id: "2", name: "Widget", unitCost: "9.5", quantity: "2.7" },
      { id: "3", name: "", unitCost: -2, quantity: 1 }
    ])

    expect(items).toEqual([
      {
        id: "2",
        name: "Widget",
        unitCost: 9.5,
        quantity: 2,
        lineCost: 19
      },
      {
        id: "3",
        name: "",
        unitCost: 0,
        quantity: 1,
        lineCost: 0
      }
    ])
  })
})
