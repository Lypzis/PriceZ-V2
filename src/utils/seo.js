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

export function buildSocialMeta ({ title, description, path, locale, imagePath = "/icons/icon-512.png" }) {
  const ogLocale = locale === "pt-BR" ? "pt_BR" : "en_US"
  const url = buildCanonicalUrl(path)
  const imageUrl = buildCanonicalUrl(imagePath)

  return {
    ogType: {
      property: "og:type",
      content: "website"
    },
    ogSiteName: {
      property: "og:site_name",
      content: "PriceZ"
    },
    ogLocale: {
      property: "og:locale",
      content: ogLocale
    },
    ogTitle: {
      property: "og:title",
      content: title
    },
    ogDescription: {
      property: "og:description",
      content: description
    },
    ogUrl: {
      property: "og:url",
      content: url
    },
    ogImage: {
      property: "og:image",
      content: imageUrl
    },
    twitterCard: {
      name: "twitter:card",
      content: "summary_large_image"
    },
    twitterTitle: {
      name: "twitter:title",
      content: title
    },
    twitterDescription: {
      name: "twitter:description",
      content: description
    },
    twitterImage: {
      name: "twitter:image",
      content: imageUrl
    }
  }
}
