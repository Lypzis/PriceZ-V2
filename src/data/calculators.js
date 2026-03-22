export const calculators = [
  {
    key: "mercadoLivre",
    slug: "mercado-livre",
    shortPath: "ml",
    seoExample: {
      productCost: 70,
      shipping: 12,
      desiredProfit: 24
    },
    presets: [
      { id: "classico", feePercent: 11, paymentFeePercent: 0, adsFeePercent: 0 },
      { id: "premium", feePercent: 16, paymentFeePercent: 0, adsFeePercent: 0 },
      { id: "premiumAds", feePercent: 16, paymentFeePercent: 0, adsFeePercent: 5 }
    ]
  },
  {
    key: "shopee",
    slug: "shopee",
    shortPath: "shp",
    seoExample: {
      productCost: 38,
      shipping: 7,
      desiredProfit: 14
    },
    presets: [
      { id: "standard", feePercent: 14, paymentFeePercent: 0, adsFeePercent: 0 },
      { id: "freeShipping", feePercent: 20, paymentFeePercent: 0, adsFeePercent: 0 },
      { id: "adsBoost", feePercent: 14, paymentFeePercent: 0, adsFeePercent: 4 }
    ]
  },
  {
    key: "amazon",
    slug: "amazon",
    shortPath: "amz",
    seoExample: {
      productCost: 95,
      shipping: 9,
      desiredProfit: 26
    },
    presets: [
      { id: "electronics", feePercent: 8, paymentFeePercent: 0, adsFeePercent: 0 },
      { id: "general", feePercent: 15, paymentFeePercent: 0, adsFeePercent: 0 },
      { id: "adsBoost", feePercent: 15, paymentFeePercent: 0, adsFeePercent: 3 }
    ]
  },
  {
    key: "etsy",
    slug: "etsy",
    shortPath: "etsy",
    seoExample: {
      productCost: 24,
      shipping: 6,
      desiredProfit: 12
    },
    presets: [
      { id: "standard", feePercent: 6.5, paymentFeePercent: 3, adsFeePercent: 0 },
      { id: "offsiteAds", feePercent: 6.5, paymentFeePercent: 3, adsFeePercent: 12 }
    ]
  },
  {
    key: "shopify",
    slug: "shopify",
    shortPath: "sfy",
    seoExample: {
      productCost: 55,
      shipping: 0,
      desiredProfit: 18
    },
    presets: [
      { id: "basic", feePercent: 0, paymentFeePercent: 2.9, adsFeePercent: 0 },
      { id: "grow", feePercent: 0, paymentFeePercent: 2.7, adsFeePercent: 0 },
      { id: "advanced", feePercent: 0, paymentFeePercent: 2.5, adsFeePercent: 0 }
    ]
  }
]

export function buildPresetSlug (presetOrId) {
  const value = typeof presetOrId === "string" ? presetOrId : presetOrId?.slug || presetOrId?.id || ""

  return String(value)
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/[\s_]+/g, "-")
    .toLowerCase()
}

function buildPresetLookupKey (presetOrId) {
  return buildPresetSlug(presetOrId).replace(/-/g, "")
}

export function getCalculatorBySlug (slug) {
  return calculators.find((calculator) => calculator.slug === String(slug || ""))
}

export function getCalculatorPresetById (calculatorOrSlug, presetId) {
  const calculator = typeof calculatorOrSlug === "string"
    ? getCalculatorBySlug(calculatorOrSlug)
    : calculatorOrSlug

  return calculator?.presets.find((preset) => preset.id === String(presetId || "")) || null
}

export function getCalculatorPresetSlug (calculatorOrSlug, presetId) {
  const preset = getCalculatorPresetById(calculatorOrSlug, presetId)
  return preset ? buildPresetSlug(preset) : ""
}

export function resolveCalculatorPreset (calculatorOrSlug, presetRouteValue) {
  const calculator = typeof calculatorOrSlug === "string"
    ? getCalculatorBySlug(calculatorOrSlug)
    : calculatorOrSlug

  const rawValue = String(presetRouteValue || "")
  if (!calculator || !rawValue) {
    return null
  }

  const normalizedValue = buildPresetSlug(rawValue)
  const lookupKey = buildPresetLookupKey(rawValue)

  return calculator.presets.find((preset) =>
    preset.id === rawValue ||
    buildPresetSlug(preset) === normalizedValue ||
    buildPresetLookupKey(preset) === lookupKey
  ) || null
}

export function buildPresetCalculatorRoutes (locales = []) {
  return locales.flatMap((locale) =>
    calculators.flatMap((calculator) =>
      calculator.presets.map((preset) => `/${locale}/calculators/${calculator.slug}/${buildPresetSlug(preset)}`)
    )
  )
}
