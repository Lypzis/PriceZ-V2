export const SITE_URL = "https://pricezapp.com"

export function buildCanonicalUrl (path = "/") {
  const normalizedPath = normalizeCanonicalPath(path)
  return new URL(normalizedPath, SITE_URL).toString()
}

function normalizeCanonicalPath (path = "/") {
  const input = String(path || "/")
  const prefixedPath = input.startsWith("/") ? input : `/${input}`

  if (prefixedPath === "/") {
    return "/"
  }

  if (prefixedPath.endsWith("/")) {
    return prefixedPath
  }

  const pathname = prefixedPath.split("?")[0].split("#")[0]
  const lastSegment = pathname.split("/").filter(Boolean).pop() || ""
  const hasFileExtension = lastSegment.includes(".")

  if (hasFileExtension) {
    return prefixedPath
  }

  return `${prefixedPath}/`
}

export function buildAlternateLocaleLinks (pathsByLocale, options = {}) {
  const xDefaultPath = options.xDefaultPath ?? pathsByLocale.en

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
      href: buildCanonicalUrl(xDefaultPath)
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

export function buildStructuredDataScript (id, schema) {
  return {
    id,
    type: "application/ld+json",
    innerHTML: JSON.stringify(schema)
  }
}

export function buildFaqSchema (items = []) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  }
}

export function buildItemListSchema (items = []) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      description: item.description,
      url: buildCanonicalUrl(item.path || item.url || "/")
    }))
  }
}

export function buildBreadcrumbSchema (items = []) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path || item.url || "/")
    }))
  }
}

export function buildWebSiteSchema ({ name = "PriceZ", description = "", path = "/", inLanguage }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    url: buildCanonicalUrl(path),
    ...(description ? { description } : {}),
    ...(inLanguage ? { inLanguage } : {})
  }
}

export function buildWebApplicationSchema ({
  name,
  description,
  path,
  inLanguage,
  applicationCategory,
  applicationSubCategory,
  featureList = [],
  offers,
  operatingSystem = "Web"
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    url: buildCanonicalUrl(path),
    description,
    operatingSystem,
    ...(inLanguage ? { inLanguage } : {}),
    ...(applicationCategory ? { applicationCategory } : {}),
    ...(applicationSubCategory ? { applicationSubCategory } : {}),
    ...(featureList.length ? { featureList } : {}),
    ...(offers ? { offers } : {}),
    isAccessibleForFree: true,
    publisher: {
      "@type": "Organization",
      name: "PriceZ",
      url: SITE_URL
    }
  }
}
