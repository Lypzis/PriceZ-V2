import { buildDiscountImpactScenario, calculateDiscountedPrice } from "src/utils/discountImpact"

describe("discountImpact", () => {
  it("calculates percent-based discount impact", () => {
    const scenario = buildDiscountImpactScenario({
      salePrice: 100,
      productCost: 40,
      shipping: 10,
      feePercent: 10,
      paymentFeePercent: 3,
      adsFeePercent: 2,
      discountMode: "percent",
      discountValue: 20
    })

    expect(scenario.discountedPrice).toBe(80)
    expect(scenario.discountAmount).toBe(20)
    expect(scenario.effectiveDiscountPercent).toBe(20)
    expect(scenario.breakEvenPrice).toBeCloseTo(58.82, 2)
    expect(scenario.breakEvenDiscountAmount).toBeCloseTo(41.18, 2)
    expect(scenario.breakEvenDiscountPercent).toBeCloseTo(41.18, 2)
    expect(scenario.originalMetrics.realizedProfit).toBeCloseTo(35)
    expect(scenario.discountedMetrics.realizedProfit).toBeCloseTo(18)
    expect(scenario.deltas.realizedProfit).toBeCloseTo(-17)
  })

  it("calculates fixed-amount discount impact", () => {
    const scenario = buildDiscountImpactScenario({
      salePrice: 75,
      productCost: 30,
      shipping: 5,
      feePercent: 10,
      discountMode: "amount",
      discountValue: 15
    })

    expect(scenario.discountedPrice).toBe(60)
    expect(scenario.discountAmount).toBe(15)
    expect(scenario.effectiveDiscountPercent).toBeCloseTo(20)
    expect(scenario.breakEvenPrice).toBeCloseTo(38.89, 2)
    expect(scenario.breakEvenDiscountPercent).toBeCloseTo(48.15, 2)
    expect(scenario.originalMetrics.realizedProfit).toBeCloseTo(32.5)
    expect(scenario.discountedMetrics.realizedProfit).toBeCloseTo(19)
  })

  it("returns zero break-even discount when the original price is already unprofitable", () => {
    const scenario = buildDiscountImpactScenario({
      salePrice: 40,
      productCost: 45,
      shipping: 5,
      feePercent: 10
    })

    expect(scenario.breakEvenPrice).toBeCloseTo(55.56, 2)
    expect(scenario.breakEvenDiscountAmount).toBe(0)
    expect(scenario.breakEvenDiscountPercent).toBe(0)
  })

  it("clamps discounted price at zero", () => {
    expect(calculateDiscountedPrice({
      salePrice: 30,
      discountMode: "amount",
      discountValue: 40
    })).toBe(0)
  })
})
