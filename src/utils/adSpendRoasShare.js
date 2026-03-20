import { calculators, getCalculatorBySlug, getCalculatorPresetById } from "src/data/calculators"

export function buildAdSpendRoasShareQuery ({
  platform = calculators[0]?.slug || "",
  preset = "",
  salePrice,
  productCost,
  shipping = 0,
  feePercent = 0,
  paymentFeePercent = 0,
  adsFeePercent = 0,
  targetProfit = 0,
  actualAdSpend = 0
}) {
  const query = {
    platform,
    price: String(normalizeNumber(salePrice)),
    cost: String(normalizeNumber(productCost)),
    fee: String(normalizeNumber(feePercent))
  }

  if (preset) {
    query.preset = preset
  }

  const normalizedShipping = normalizeNumber(shipping)
  if (normalizedShipping > 0) {
    query.ship = String(normalizedShipping)
  }

  const normalizedPaymentFeePercent = normalizeNumber(paymentFeePercent)
  if (normalizedPaymentFeePercent > 0) {
    query.pay = String(normalizedPaymentFeePercent)
  }

  const normalizedAdsFeePercent = normalizeNumber(adsFeePercent)
  if (normalizedAdsFeePercent > 0) {
    query.ads = String(normalizedAdsFeePercent)
  }

  const normalizedTargetProfit = normalizeNumber(targetProfit)
  if (normalizedTargetProfit > 0) {
    query.target = String(normalizedTargetProfit)
  }

  const normalizedActualAdSpend = normalizeNumber(actualAdSpend)
  if (normalizedActualAdSpend > 0) {
    query.spend = String(normalizedActualAdSpend)
  }

  return query
}

export function parseAdSpendRoasShareState ({
  query = {},
  calculatorCatalog = calculators
}) {
  if (!hasAdSpendRoasShareQuery(query)) {
    return null
  }

  const platform = parsePlatform(query.platform, calculatorCatalog)
  const calculator = getCalculatorBySlug(platform)
  const preset = parsePreset(query.preset, calculator)

  return {
    platform,
    preset,
    formState: {
      salePrice: parseQueryNumber(query.price),
      productCost: parseQueryNumber(query.cost),
      shipping: parseQueryNumber(query.ship ?? query.shipping) ?? 0,
      feePercent: parseQueryNumber(query.fee),
      paymentFeePercent: parseQueryNumber(query.pay ?? query.paymentFee) ?? 0,
      adsFeePercent: parseQueryNumber(query.ads ?? query.adsFee) ?? 0,
      targetProfit: parseQueryNumber(query.target) ?? 0,
      actualAdSpend: parseQueryNumber(query.spend ?? query.adSpend) ?? 0
    }
  }
}

export function hasAdSpendRoasShareQuery (query = {}) {
  return ["platform", "price", "cost", "fee"]
    .some((key) => Object.prototype.hasOwnProperty.call(query, key))
}

function parsePlatform (value, calculatorCatalog) {
  const rawValue = readQueryValue(value)
  return (calculatorCatalog || []).some((calculator) => calculator.slug === rawValue)
    ? rawValue
    : calculatorCatalog[0]?.slug || ""
}

function parsePreset (value, calculator) {
  const rawValue = readQueryValue(value)
  if (rawValue === "custom") {
    return "custom"
  }

  return getCalculatorPresetById(calculator, rawValue) ? rawValue : (calculator?.presets[0]?.id || "custom")
}

function parseQueryNumber (value) {
  const rawValue = readQueryValue(value)
  if (rawValue === null || rawValue === "") {
    return null
  }

  const parsed = Number(rawValue)
  return Number.isNaN(parsed) ? null : parsed
}

function readQueryValue (value) {
  if (Array.isArray(value)) {
    return value[0] ?? null
  }

  if (value === undefined) {
    return null
  }

  return value
}

function normalizeNumber (value) {
  const parsed = Number(value)
  if (Number.isNaN(parsed) || parsed < 0) {
    return 0
  }

  return parsed
}
