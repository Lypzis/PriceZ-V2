import { calculators, getCalculatorBySlug, getCalculatorPresetById } from "src/data/calculators"

const VALID_DISCOUNT_MODES = new Set(["percent", "amount"])

export function buildDiscountImpactShareQuery ({
  platform = calculators[0]?.slug || "",
  preset = "",
  salePrice,
  discountMode = "percent",
  discountValue,
  productCost,
  shipping = 0,
  feePercent = 0,
  paymentFeePercent = 0,
  adsFeePercent = 0
}) {
  const query = {
    platform,
    mode: normalizeDiscountMode(discountMode),
    price: String(normalizeNumber(salePrice)),
    discount: String(normalizeNumber(discountValue)),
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

  return query
}

export function parseDiscountImpactShareState ({
  query = {},
  calculatorCatalog = calculators
}) {
  if (!hasDiscountImpactShareQuery(query)) {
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
      discountMode: normalizeDiscountMode(readQueryValue(query.mode)),
      discountValue: parseQueryNumber(query.discount),
      productCost: parseQueryNumber(query.cost),
      shipping: parseQueryNumber(query.ship ?? query.shipping) ?? 0,
      feePercent: parseQueryNumber(query.fee),
      paymentFeePercent: parseQueryNumber(query.pay ?? query.paymentFee) ?? 0,
      adsFeePercent: parseQueryNumber(query.ads ?? query.adsFee) ?? 0
    }
  }
}

export function hasDiscountImpactShareQuery (query = {}) {
  return ["platform", "price", "discount", "cost", "fee"]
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

function normalizeDiscountMode (value) {
  return VALID_DISCOUNT_MODES.has(value) ? value : "percent"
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
