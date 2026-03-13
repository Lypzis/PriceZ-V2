export const SITE_URL = "https://pricezapp.com"

export function buildCanonicalUrl (path = "/") {
  const normalizedPath = String(path || "/").startsWith("/") ? String(path || "/") : `/${path}`
  return new URL(normalizedPath, SITE_URL).toString()
}

export function buildAlternateLocaleLinks (pathsByLocale) {
  return {
    alternateEn: {
      rel: "alternate",
      hreflang: "en",
      href: buildCanonicalUrl(pathsByLocale.en)
    },
    alternatePtBr: {
      rel: "alternate",
      hreflang: "pt-BR",
      href: buildCanonicalUrl(pathsByLocale["pt-BR"])
    },
    alternateDefault: {
      rel: "alternate",
      hreflang: "x-default",
      href: buildCanonicalUrl(pathsByLocale.en)
    }
  }
}
