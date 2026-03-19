import {
  SITE_URL,
  buildAlternateLocaleLinks,
  buildBreadcrumbSchema,
  buildCanonicalUrl,
  buildFaqSchema,
  buildItemListSchema,
  buildStructuredDataScript,
  buildWebApplicationSchema,
  buildWebSiteSchema
} from "src/utils/seo"

describe("seo utils", () => {
  it("builds website schema with a canonical localized URL", () => {
    expect(
      buildWebSiteSchema({
        description: "Marketplace calculators",
        path: "/en",
        inLanguage: "en"
      })
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "PriceZ",
      url: `${SITE_URL}/en/`,
      description: "Marketplace calculators",
      inLanguage: "en"
    })
  })

  it("builds an item list with canonical calculator URLs", () => {
    expect(
      buildItemListSchema([
        {
          name: "Amazon Fee Calculator",
          description: "Preview Amazon marketplace fees",
          path: "/en/calculators/amazon"
        }
      ])
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      numberOfItems: 1,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Amazon Fee Calculator",
          description: "Preview Amazon marketplace fees",
          url: `${SITE_URL}/en/calculators/amazon/`
        }
      ]
    })
  })

  it("supports a custom x-default alternate URL", () => {
    expect(
      buildAlternateLocaleLinks(
        {
          en: "/en",
          "pt-BR": "/pt-br"
        },
        {
          xDefaultPath: "/"
        }
      )
    ).toEqual({
      alternateEn: {
        rel: "alternate",
        hreflang: "en",
        href: `${SITE_URL}/en/`
      },
      alternatePtBr: {
        rel: "alternate",
        hreflang: "pt-BR",
        href: `${SITE_URL}/pt-br/`
      },
      alternateDefault: {
        rel: "alternate",
        hreflang: "x-default",
        href: `${SITE_URL}/`
      }
    })
  })

  it("builds FAQ, breadcrumb, and web application schema payloads", () => {
    expect(
      buildFaqSchema([
        {
          question: "What is a marketplace pricing calculator?",
          answer: "It estimates fees and profit margin."
        }
      ])
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is a marketplace pricing calculator?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It estimates fees and profit margin."
          }
        }
      ]
    })

    expect(
      buildBreadcrumbSchema([
        { name: "PriceZ", path: "/en" },
        { name: "Amazon Fee Calculator", path: "/en/calculators/amazon" }
      ])
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "PriceZ",
          item: `${SITE_URL}/en/`
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Amazon Fee Calculator",
          item: `${SITE_URL}/en/calculators/amazon/`
        }
      ]
    })

    expect(
      buildWebApplicationSchema({
        name: "Amazon Fee Calculator | PriceZ",
        description: "Calculate the ideal selling price for Amazon listings.",
        path: "/en/calculators/amazon",
        inLanguage: "en",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Marketplace pricing calculator",
        featureList: ["Referral fee planning", "Profit margin estimate"],
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD"
        }
      })
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Amazon Fee Calculator | PriceZ",
      url: `${SITE_URL}/en/calculators/amazon/`,
      description: "Calculate the ideal selling price for Amazon listings.",
      operatingSystem: "Web",
      inLanguage: "en",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Marketplace pricing calculator",
      featureList: ["Referral fee planning", "Profit margin estimate"],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD"
      },
      isAccessibleForFree: true,
      publisher: {
        "@type": "Organization",
        name: "PriceZ",
        url: SITE_URL
      }
    })
  })

  it("serializes JSON-LD scripts for head injection", () => {
    expect(
      buildStructuredDataScript("seo-schema", {
        "@context": "https://schema.org",
        "@type": "Thing",
        name: "PriceZ"
      })
    ).toEqual({
      id: "seo-schema",
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Thing",
        name: "PriceZ"
      })
    })
  })

  it("adds trailing slashes to page URLs but leaves asset paths unchanged", () => {
    expect(buildCanonicalUrl("/en/compare-marketplaces")).toBe(`${SITE_URL}/en/compare-marketplaces/`)
    expect(buildCanonicalUrl("/icons/icon-512.png")).toBe(`${SITE_URL}/icons/icon-512.png`)
  })
})
