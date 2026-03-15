import { buildSalePriceSliderConfig } from "src/utils/comparisonSlider"

describe("comparisonSlider", () => {
  it("builds a stable range from the reference price", () => {
    const slider = buildSalePriceSliderConfig({
      salePrice: 600,
      productCost: 400,
      shipping: 40,
      referencePrice: 500
    })

    expect(slider).toEqual({
      visible: true,
      min: 250,
      max: 1000,
      step: 1,
      value: 600
    })
  })

  it("falls back to baseline cost plus shipping when no reference price exists", () => {
    const slider = buildSalePriceSliderConfig({
      salePrice: null,
      productCost: 400,
      shipping: 40
    })

    expect(slider).toEqual({
      visible: true,
      min: 220,
      max: 880,
      step: 1,
      value: 440
    })
  })

  it("clamps the current value into the available range", () => {
    const slider = buildSalePriceSliderConfig({
      salePrice: 1400,
      productCost: 400,
      shipping: 40,
      referencePrice: 500
    })

    expect(slider.value).toBe(1000)
  })

  it("hides the slider when there is no usable price anchor", () => {
    const slider = buildSalePriceSliderConfig({
      salePrice: null,
      productCost: null,
      shipping: null,
      referencePrice: 0
    })

    expect(slider.visible).toBe(false)
  })
})
