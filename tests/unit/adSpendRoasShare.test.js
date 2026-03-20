import {
  buildAdSpendRoasShareQuery,
  hasAdSpendRoasShareQuery,
  parseAdSpendRoasShareState
} from "src/utils/adSpendRoasShare"

describe("adSpendRoasShare", () => {
  it("builds a share query for the ad-spend tool", () => {
    const query = buildAdSpendRoasShareQuery({
      platform: "shopify",
      preset: "basic",
      salePrice: 120,
      productCost: 55,
      shipping: 8,
      feePercent: 0,
      paymentFeePercent: 2.9,
      adsFeePercent: 1,
      targetProfit: 12,
      actualAdSpend: 18
    })

    expect(query).toEqual({
      platform: "shopify",
      preset: "basic",
      price: "120",
      cost: "55",
      fee: "0",
      ship: "8",
      pay: "2.9",
      ads: "1",
      target: "12",
      spend: "18"
    })
  })

  it("parses shared state from query params", () => {
    const state = parseAdSpendRoasShareState({
      query: {
        platform: "amazon",
        preset: "general",
        price: "100",
        cost: "40",
        ship: "10",
        fee: "10",
        pay: "3",
        ads: "2",
        target: "10",
        spend: "15"
      }
    })

    expect(state).toEqual({
      platform: "amazon",
      preset: "general",
      formState: {
        salePrice: 100,
        productCost: 40,
        shipping: 10,
        feePercent: 10,
        paymentFeePercent: 3,
        adsFeePercent: 2,
        targetProfit: 10,
        actualAdSpend: 15
      }
    })
  })

  it("detects when a route contains ad-spend state", () => {
    expect(hasAdSpendRoasShareQuery({})).toBe(false)
    expect(hasAdSpendRoasShareQuery({ price: "100" })).toBe(true)
  })
})
