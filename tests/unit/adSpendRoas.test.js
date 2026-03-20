import { buildAdSpendRoasScenario } from "src/utils/adSpendRoas"

describe("adSpendRoas", () => {
  it("computes threshold and actual ad-spend metrics", () => {
    const scenario = buildAdSpendRoasScenario({
      salePrice: 100,
      productCost: 40,
      shipping: 10,
      feePercent: 10,
      paymentFeePercent: 3,
      adsFeePercent: 2,
      targetProfit: 10,
      actualAdSpend: 15
    })

    expect(scenario.profitBeforeAdSpend).toBeCloseTo(35, 4)
    expect(scenario.maxAdSpend).toBeCloseTo(25, 4)
    expect(scenario.requiredRoas).toBeCloseTo(4, 4)
    expect(scenario.breakEvenRoas).toBeCloseTo(2.8571, 4)
    expect(scenario.actualProfitAfterAdSpend).toBeCloseTo(20, 4)
    expect(scenario.actualMarginAfterAdSpend).toBeCloseTo(20, 4)
    expect(scenario.actualRoas).toBeCloseTo(6.6667, 4)
    expect(scenario.meetsTargetProfit).toBe(true)
  })

  it("returns no allowable ad spend when the target profit is already unreachable", () => {
    const scenario = buildAdSpendRoasScenario({
      salePrice: 50,
      productCost: 30,
      shipping: 8,
      feePercent: 20,
      targetProfit: 20,
      actualAdSpend: 5
    })

    expect(scenario.profitBeforeAdSpend).toBeCloseTo(2, 4)
    expect(scenario.maxAdSpend).toBe(0)
    expect(scenario.requiredRoas).toBeNull()
    expect(scenario.actualProfitAfterAdSpend).toBeCloseTo(-3, 4)
    expect(scenario.meetsTargetProfit).toBe(false)
  })
})
