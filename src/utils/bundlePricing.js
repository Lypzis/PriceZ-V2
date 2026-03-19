import { calculateMetrics } from "src/utils/calculatorMath"

export function buildBundlePricingScenario ({
  items,
  shipping = 0,
  desiredProfit = 0,
  feePercent = 0,
  paymentFeePercent = 0,
  adsFeePercent = 0
}) {
  const normalizedItems = normalizeItems(items)
  const bundleSubtotalCost = normalizedItems.reduce((sum, item) => sum + item.lineCost, 0)
  const totalUnits = normalizedItems.reduce((sum, item) => sum + item.quantity, 0)
  const totalCostWithShipping = bundleSubtotalCost + normalizeNumber(shipping)
  const metrics = calculateMetrics({
    cost: bundleSubtotalCost,
    shipping: normalizeNumber(shipping),
    desiredProfit: normalizeNumber(desiredProfit),
    feePercent: normalizeNumber(feePercent),
    paymentFeePercent: normalizeNumber(paymentFeePercent),
    adsFeePercent: normalizeNumber(adsFeePercent)
  })

  return {
    items: normalizedItems,
    bundleSubtotalCost,
    totalUnits,
    totalCostWithShipping,
    desiredProfit: normalizeNumber(desiredProfit),
    metrics,
    effectiveUnitPrice: totalUnits > 0 ? metrics.recommendedPrice / totalUnits : 0
  }
}

export function normalizeBundleItems (items) {
  return normalizeItems(items)
}

function normalizeItems (items) {
  return (Array.isArray(items) ? items : [])
    .map((item, index) => {
      const quantity = normalizeQuantity(item?.quantity)
      const unitCost = normalizeNumber(item?.unitCost)

      return {
        id: String(item?.id || `item-${index + 1}`),
        name: String(item?.name || "").trim(),
        unitCost,
        quantity,
        lineCost: unitCost * quantity
      }
    })
    .filter((item) => item.quantity > 0 || item.unitCost > 0 || item.name)
}

function normalizeNumber (value) {
  const parsed = Number(value)
  if (Number.isNaN(parsed) || parsed < 0) {
    return 0
  }

  return parsed
}

function normalizeQuantity (value) {
  const parsed = Math.floor(Number(value))
  if (Number.isNaN(parsed) || parsed < 0) {
    return 0
  }

  return parsed
}
