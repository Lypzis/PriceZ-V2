export const feeAssumptions = [
  {
    slug: "mercado-livre",
    lastReviewed: "2026-03-19"
  },
  {
    slug: "shopee",
    lastReviewed: "2026-03-19"
  },
  {
    slug: "amazon",
    lastReviewed: "2026-03-19"
  },
  {
    slug: "etsy",
    lastReviewed: "2026-03-19"
  },
  {
    slug: "shopify",
    lastReviewed: "2026-03-19"
  }
]

export function getFeeAssumptionBySlug (slug) {
  return feeAssumptions.find((item) => item.slug === String(slug || "")) || null
}
