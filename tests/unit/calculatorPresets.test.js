import {
  applyPresetToState,
  CUSTOM_PRESET_ID,
  findMatchingPresetId
} from "src/utils/calculatorPresets"

describe("calculatorPresets", () => {
  const presets = [
    { id: "standard", feePercent: 14, paymentFeePercent: 0, adsFeePercent: 0 },
    { id: "adsBoost", feePercent: 14, paymentFeePercent: 0, adsFeePercent: 4 }
  ]

  it("applies preset-controlled fields without resetting core values", () => {
    const result = applyPresetToState(
      {
        productCost: 20,
        desiredProfit: 10,
        feePercent: 0,
        paymentFeePercent: 1,
        adsFeePercent: 2,
        shipping: 6
      },
      {
        shipping: true,
        paymentFee: true,
        adsFee: true
      },
      presets[0]
    )

    expect(result.formState).toMatchObject({
      productCost: 20,
      desiredProfit: 10,
      feePercent: 14,
      paymentFeePercent: 0,
      adsFeePercent: 0
    })
    expect(result.optionalFields).toEqual({
      shipping: true,
      paymentFee: false,
      adsFee: false
    })
  })

  it("finds the matching preset from current state", () => {
    const presetId = findMatchingPresetId(
      presets,
      {
        feePercent: 14,
        paymentFeePercent: 0,
        adsFeePercent: 4,
        shipping: 0
      },
      {
        shipping: false,
        paymentFee: false,
        adsFee: true
      }
    )

    expect(presetId).toBe("adsBoost")
  })

  it("falls back to custom when inputs diverge from presets", () => {
    const presetId = findMatchingPresetId(
      presets,
      {
        feePercent: 13,
        paymentFeePercent: 0,
        adsFeePercent: 4,
        shipping: 0
      },
      {
        shipping: false,
        paymentFee: false,
        adsFee: true
      }
    )

    expect(presetId).toBe(CUSTOM_PRESET_ID)
  })
})
