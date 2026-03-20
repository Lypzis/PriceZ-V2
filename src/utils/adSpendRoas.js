import { calculateReverseMetrics } from "src/utils/calculatorMath"

export function buildAdSpendRoasScenario ({
  salePrice,
  productCost,
  shipping = 0,
  feePercent = 0,
  paymentFeePercent = 0,
  adsFeePercent = 0,
  targetProfit = 0,
  actualAdSpend = 0
}) {
  const normalizedSalePrice = normalizeNumber(salePrice)
  const normalizedProductCost = normalizeNumber(productCost)
  const normalizedShipping = normalizeNumber(shipping)
  const normalizedFeePercent = normalizeNumber(feePercent)
  const normalizedPaymentFeePercent = normalizeNumber(paymentFeePercent)
  const normalizedAdsFeePercent = normalizeNumber(adsFeePercent)
  const normalizedTargetProfit = normalizeNumber(targetProfit)
  const normalizedActualAdSpend = normalizeNumber(actualAdSpend)

  const platformMetrics = calculateReverseMetrics({
    salePrice: normalizedSalePrice,
    cost: normalizedProductCost,
    shipping: normalizedShipping,
    feePercent: normalizedFeePercent,
    paymentFeePercent: normalizedPaymentFeePercent,
    adsFeePercent: normalizedAdsFeePercent
  })

  const profitBeforeAdSpend = platformMetrics.realizedProfit
  const maxAdSpend = Math.max(0, profitBeforeAdSpend - normalizedTargetProfit)
  const breakEvenAdSpend = Math.max(0, profitBeforeAdSpend)
  const requiredRoas = maxAdSpend > 0 ? normalizedSalePrice / maxAdSpend : null
  const breakEvenRoas = breakEvenAdSpend > 0 ? normalizedSalePrice / breakEvenAdSpend : null
  const actualProfitAfterAdSpend = profitBeforeAdSpend - normalizedActualAdSpend
  const actualMarginAfterAdSpend = normalizedSalePrice > 0
    ? (actualProfitAfterAdSpend / normalizedSalePrice) * 100
    : 0
  const actualRoas = normalizedActualAdSpend > 0 ? normalizedSalePrice / normalizedActualAdSpend : null

  return {
    salePrice: normalizedSalePrice,
    productCost: normalizedProductCost,
    shipping: normalizedShipping,
    feePercent: normalizedFeePercent,
    paymentFeePercent: normalizedPaymentFeePercent,
    adsFeePercent: normalizedAdsFeePercent,
    targetProfit: normalizedTargetProfit,
    actualAdSpend: normalizedActualAdSpend,
    platformMetrics,
    profitBeforeAdSpend,
    maxAdSpend,
    breakEvenAdSpend,
    requiredRoas,
    breakEvenRoas,
    actualProfitAfterAdSpend,
    actualMarginAfterAdSpend,
    actualRoas,
    meetsTargetProfit: actualProfitAfterAdSpend >= normalizedTargetProfit,
    targetProfitGap: actualProfitAfterAdSpend - normalizedTargetProfit
  }
}

function normalizeNumber (value) {
  const parsed = Number(value)
  if (Number.isNaN(parsed) || parsed < 0) {
    return 0
  }

  return parsed
}
