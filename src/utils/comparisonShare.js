import { calculators, getCalculatorPresetById } from "src/data/calculators"

const DEFAULT_SORT = "profit"
const VALID_SORT_OPTIONS = new Set(["profit", "margin", "fees"])
const QUERY_PRESET_PREFIX = "preset_"

export function buildComparisonShareQuery ({
  salePrice,
  productCost,
  shipping = 0,
  sortBy = DEFAULT_SORT,
  selectedPresetIds = {},
  calculatorCatalog = calculators
}) {
  const query = {
    price: String(normalizeNumber(salePrice)),
    cost: String(normalizeNumber(productCost)),
    sort: normalizeSort(sortBy)
  }

  const normalizedShipping = normalizeNumber(shipping)
  if (normalizedShipping > 0) {
    query.ship = String(normalizedShipping)
  }

  for (const calculator of calculatorCatalog || []) {
    const presetId = selectedPresetIds[calculator.slug]
    if (presetId && getCalculatorPresetById(calculator, presetId)) {
      query[getPresetQueryKey(calculator.slug)] = presetId
    }
  }

  return query
}

export function parseComparisonShareState ({
  query = {},
  calculatorCatalog = calculators
}) {
  if (!hasComparisonShareQuery(query)) {
    return null
  }

  const salePrice = parseQueryNumber(query.price)
  const productCost = parseQueryNumber(query.cost)
  const shipping = parseQueryNumber(query.ship ?? query.shipping) ?? 0
  const selectedPresetIds = createDefaultPresetSelections(calculatorCatalog)

  for (const calculator of calculatorCatalog || []) {
    const sharedPresetId = readQueryValue(query[getPresetQueryKey(calculator.slug)])
    if (sharedPresetId && getCalculatorPresetById(calculator, sharedPresetId)) {
      selectedPresetIds[calculator.slug] = sharedPresetId
    }
  }

  return {
    formState: {
      salePrice,
      productCost,
      shipping
    },
    selectedPresetIds,
    sortBy: normalizeSort(readQueryValue(query.sort))
  }
}

export function hasComparisonShareQuery (query = {}) {
  return ["price", "cost", "ship", "shipping"]
    .some((key) => Object.prototype.hasOwnProperty.call(query, key))
}

function createDefaultPresetSelections (calculatorCatalog = calculators) {
  return Object.fromEntries(
    (calculatorCatalog || []).map((calculator) => [calculator.slug, calculator.presets[0]?.id || ""])
  )
}

function getPresetQueryKey (slug) {
  return `${QUERY_PRESET_PREFIX}${slug}`
}

function normalizeSort (value) {
  return VALID_SORT_OPTIONS.has(value) ? value : DEFAULT_SORT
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
