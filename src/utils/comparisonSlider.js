export function buildSalePriceSliderConfig ({
  salePrice,
  productCost,
  shipping = 0,
  referencePrice = 0
}) {
  const normalizedReferencePrice = normalizePositiveNumber(referencePrice)
  const baselinePrice = normalizePositiveNumber(productCost) + normalizePositiveNumber(shipping)
  const anchorPrice =
    normalizedReferencePrice ||
    baselinePrice ||
    normalizePositiveNumber(salePrice)

  if (anchorPrice <= 0) {
    return {
      visible: false,
      min: 1,
      max: 2,
      step: 1,
      value: 0
    }
  }

  const min = roundToSliderStep(Math.max(1, anchorPrice * 0.5))
  const max = roundToSliderStep(Math.max(min + 1, anchorPrice * 2))
  const currentValue = normalizePositiveNumber(salePrice)

  return {
    visible: true,
    min,
    max,
    step: 1,
    value: clampToRange(roundToSliderStep(currentValue || anchorPrice), min, max)
  }
}

function normalizePositiveNumber (value) {
  const parsed = Number(value)
  if (Number.isNaN(parsed) || parsed <= 0) {
    return 0
  }

  return parsed
}

function roundToSliderStep (value) {
  return Math.round(Number(value || 0))
}

function clampToRange (value, min, max) {
  return Math.min(Math.max(value, min), max)
}
