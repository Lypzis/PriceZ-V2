import { calculatePrice, calculateReverseMetrics } from "src/utils/calculatorMath"

const VALID_DISCOUNT_MODES = new Set(["percent", "amount"])

export function buildDiscountImpactScenario ({
  salePrice,
  productCost,
  shipping = 0,
  feePercent = 0,
  paymentFeePercent = 0,
  adsFeePercent = 0,
  discountMode = "percent",
  discountValue = 0
}) {
  const originalPrice = normalizeNumber(salePrice)
  const normalizedDiscountMode = normalizeDiscountMode(discountMode)
  const normalizedDiscountValue = normalizeNumber(discountValue)
  const discountedPrice = calculateDiscountedPrice({
    salePrice: originalPrice,
    discountMode: normalizedDiscountMode,
    discountValue: normalizedDiscountValue
  })
  const discountAmount = Math.max(0, originalPrice - discountedPrice)
  const effectiveDiscountPercent = originalPrice > 0 ? (discountAmount / originalPrice) * 100 : 0
  const metricsInput = {
    cost: normalizeNumber(productCost),
    shipping: normalizeNumber(shipping),
    feePercent: normalizeNumber(feePercent),
    paymentFeePercent: normalizeNumber(paymentFeePercent),
    adsFeePercent: normalizeNumber(adsFeePercent)
  }
  const originalMetrics = calculateReverseMetrics({
    salePrice: originalPrice,
    ...metricsInput
  })
  const discountedMetrics = calculateReverseMetrics({
    salePrice: discountedPrice,
    ...metricsInput
  })
  const breakEvenPrice = calculatePrice(
    metricsInput.cost,
    metricsInput.shipping,
    0,
    metricsInput.feePercent,
    metricsInput.paymentFeePercent,
    metricsInput.adsFeePercent
  )
  const breakEvenDiscountAmount = Math.max(0, originalPrice - breakEvenPrice)
  const breakEvenDiscountPercent = originalPrice > 0 ? (breakEvenDiscountAmount / originalPrice) * 100 : 0

  return {
    originalPrice,
    discountedPrice,
    discountAmount,
    discountMode: normalizedDiscountMode,
    discountValue: normalizedDiscountValue,
    effectiveDiscountPercent,
    breakEvenPrice,
    breakEvenDiscountAmount,
    breakEvenDiscountPercent,
    originalMetrics,
    discountedMetrics,
    deltas: {
      totalFeesValue: discountedMetrics.totalFeesValue - originalMetrics.totalFeesValue,
      realizedProfit: discountedMetrics.realizedProfit - originalMetrics.realizedProfit,
      profitMargin: discountedMetrics.profitMargin - originalMetrics.profitMargin
    }
  }
}

export function calculateDiscountedPrice ({
  salePrice,
  discountMode = "percent",
  discountValue = 0
}) {
  const normalizedSalePrice = normalizeNumber(salePrice)
  const normalizedDiscountValue = normalizeNumber(discountValue)

  if (normalizeDiscountMode(discountMode) === "amount") {
    return Math.max(0, normalizedSalePrice - normalizedDiscountValue)
  }

  return Math.max(0, normalizedSalePrice * (1 - (normalizedDiscountValue / 100)))
}

function normalizeDiscountMode (value) {
  return VALID_DISCOUNT_MODES.has(value) ? value : "percent"
}

function normalizeNumber (value) {
  const parsed = Number(value)
  if (Number.isNaN(parsed) || parsed < 0) {
    return 0
  }

  return parsed
}
