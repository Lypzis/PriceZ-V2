import { calculators, getCalculatorPresetById } from "src/data/calculators"
import { calculateReverseMetrics } from "src/utils/calculatorMath"

export function buildMarketplaceComparison ({
  salePrice,
  cost,
  shipping = 0,
  selectedPresetIds = {},
  calculatorCatalog = calculators
}) {
  return (calculatorCatalog || []).flatMap((calculator) => {
    const presetId = selectedPresetIds[calculator.slug] || calculator.presets[0]?.id
    const preset = getCalculatorPresetById(calculator, presetId)

    if (!preset) {
      return []
    }

    const metrics = calculateReverseMetrics({
      salePrice,
      cost,
      shipping,
      feePercent: preset.feePercent,
      paymentFeePercent: preset.paymentFeePercent,
      adsFeePercent: preset.adsFeePercent
    })

    return [{
      calculator,
      preset,
      metrics,
      totalFeePercent:
        Number(preset.feePercent || 0) +
        Number(preset.paymentFeePercent || 0) +
        Number(preset.adsFeePercent || 0)
    }]
  })
}

export function sortMarketplaceComparisonEntries (entries = [], sortBy = "profit") {
  const rows = [...entries]

  rows.sort((left, right) => {
    const leftValue = getSortValue(left, sortBy)
    const rightValue = getSortValue(right, sortBy)

    if (rightValue !== leftValue) {
      return rightValue - leftValue
    }

    return String(left?.calculator?.slug || "").localeCompare(String(right?.calculator?.slug || ""))
  })

  return rows
}

function getSortValue (entry, sortBy) {
  if (sortBy === "margin") {
    return Number(entry?.metrics?.profitMargin || 0)
  }

  if (sortBy === "fees") {
    return Number(entry?.metrics?.totalFeesValue || 0) * -1
  }

  return Number(entry?.metrics?.realizedProfit || 0)
}
