import {
  buildBundlePricingShareQuery,
  hasBundlePricingShareQuery,
  parseBundlePricingShareState
} from "src/utils/bundlePricingShare"

describe("bundlePricingShare", () => {
  it("builds a share query for bundle pricing", () => {
    const query = buildBundlePricingShareQuery({
      platform: "amazon",
      presetId: "general",
      items: [
        { name: "Item A", unitCost: 12, quantity: 2 },
        { name: "Item B", unitCost: 8, quantity: 1 }
      ],
      shipping: 5,
      desiredProfit: 10,
      feePercent: 15,
      paymentFeePercent: 3
    })

    expect(query).toEqual({
      platform: "amazon",
      preset: "general",
      items: "Item%20A~12~2|Item%20B~8~1",
      ship: "5",
      profit: "10",
      fee: "15",
      pfee: "3"
    })
  })

  it("parses shared bundle state from query params", () => {
    const state = parseBundlePricingShareState({
      platform: "etsy",
      preset: "offsiteAds",
      items: "Sticker%20Pack~4.5~3|Bonus~1~1",
      ship: "6",
      profit: "12",
      fee: "6.5",
      pfee: "3",
      afee: "12"
    })

    expect(state).toEqual({
      platform: "etsy",
      presetId: "offsiteAds",
      items: [
        { id: "item-1", name: "Sticker Pack", unitCost: 4.5, quantity: 3 },
        { id: "item-2", name: "Bonus", unitCost: 1, quantity: 1 }
      ],
      shipping: 6,
      desiredProfit: 12,
      feePercent: 6.5,
      paymentFeePercent: 3,
      adsFeePercent: 12
    })
  })

  it("detects when a route contains bundle pricing state", () => {
    expect(hasBundlePricingShareQuery({})).toBe(false)
    expect(hasBundlePricingShareQuery({ items: "Item~10~1" })).toBe(true)
  })
})
