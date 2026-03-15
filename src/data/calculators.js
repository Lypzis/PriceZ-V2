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

export function getCalculatorBySlug (slug) {
  return calculators.find((calculator) => calculator.slug === String(slug || ""))
}

export function getCalculatorPresetById (calculatorOrSlug, presetId) {
  const calculator = typeof calculatorOrSlug === "string"
    ? getCalculatorBySlug(calculatorOrSlug)
    : calculatorOrSlug

  return calculator?.presets.find((preset) => preset.id === String(presetId || "")) || null
}

export function buildPresetCalculatorRoutes (locales = []) {
  return locales.flatMap((locale) =>
    calculators.flatMap((calculator) =>
      calculator.presets.map((preset) => `/${locale}/calculators/${calculator.slug}/${preset.id}`)
    )
  )
}
