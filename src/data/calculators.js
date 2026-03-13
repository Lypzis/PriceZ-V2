export const calculators = [
  {
    key: "mercadoLivre",
    slug: "mercado-livre",
    shortPath: "ml",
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
    presets: [
      { id: "standard", feePercent: 6.5, paymentFeePercent: 3, adsFeePercent: 0 },
      { id: "offsiteAds", feePercent: 6.5, paymentFeePercent: 3, adsFeePercent: 12 }
    ]
  },
  {
    key: "shopify",
    slug: "shopify",
    shortPath: "sfy",
    presets: [
      { id: "basic", feePercent: 0, paymentFeePercent: 2.9, adsFeePercent: 0 },
      { id: "grow", feePercent: 0, paymentFeePercent: 2.7, adsFeePercent: 0 },
      { id: "advanced", feePercent: 0, paymentFeePercent: 2.5, adsFeePercent: 0 }
    ]
  }
]
