import {
  buildDiscountImpactShareQuery,
  hasDiscountImpactShareQuery,
  parseDiscountImpactShareState
} from "src/utils/discountImpactShare"

describe("discountImpactShare", () => {
  it("builds a share query for the discount impact tool", () => {
    const query = buildDiscountImpactShareQuery({
      platform: "amazon",
      preset: "general",
      salePrice: 100,
      discountMode: "percent",
      discountValue: 15,
      productCost: 45,
      shipping: 5,
      feePercent: 15,
      paymentFeePercent: 3
    })

    expect(query).toEqual({
      platform: "amazon",
      preset: "general",
      mode: "percent",
      price: "100",
      discount: "15",
      cost: "45",
      ship: "5",
      fee: "15",
      pay: "3"
    })
  })

  it("parses shared state from query params", () => {
    const state = parseDiscountImpactShareState({
      query: {
        platform: "etsy",
        preset: "offsiteAds",
        mode: "amount",
        price: "80",
        discount: "10",
        cost: "25",
        ship: "5",
        fee: "6.5",
        pay: "3",
        ads: "12"
      }
    })

    expect(state).toEqual({
      platform: "etsy",
      preset: "offsiteAds",
      formState: {
        salePrice: 80,
        discountMode: "amount",
        discountValue: 10,
        productCost: 25,
        shipping: 5,
        feePercent: 6.5,
        paymentFeePercent: 3,
        adsFeePercent: 12
      }
    })
  })

  it("detects when a route contains discount-impact state", () => {
    expect(hasDiscountImpactShareQuery({})).toBe(false)
    expect(hasDiscountImpactShareQuery({ price: "80" })).toBe(true)
  })
})
