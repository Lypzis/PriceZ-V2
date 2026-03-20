import { readStoredLocale } from "src/i18n/localePreference"
import { localeToRouteSegment } from "src/utils/localeRouting"

const localizedChildren = [
  { path: "", component: () => import("pages/IndexPage.vue") },
  { path: "about", component: () => import("pages/AboutPage.vue") },
  { path: "privacy-policy", component: () => import("pages/PrivacyPolicyPage.vue") },
  { path: "terms", component: () => import("pages/TermsOfServicePage.vue") },
  { path: "terms-of-service", redirect: (to) => `/${to.params.locale}/terms` },
  { path: "contact", component: () => import("pages/ContactPage.vue") },
  { path: "fee-assumptions", component: () => import("pages/FeeAssumptionsPage.vue") },
  {
    path: "compare-marketplaces",
    component: () => import("pages/calculator/MarketplaceComparisonPage.vue")
  },
  {
    path: "bundle-pricing-calculator",
    component: () => import("pages/calculator/BundlePricingPage.vue")
  },
  {
    path: "ad-spend-roas-calculator",
    component: () => import("pages/calculator/AdSpendRoasPage.vue")
  },
  {
    path: "discount-impact-calculator",
    component: () => import("pages/calculator/DiscountImpactPage.vue")
  },
  {
    path: "calculators/:platform/:preset",
    component: () => import("pages/calculator/CalculatorPlatformPage.vue")
  },
  {
    path: "calculators/:platform",
    component: () => import("pages/calculator/CalculatorPlatformPage.vue")
  },
  {
    path: "calculator/:platform/:preset",
    redirect: (to) => ({
      path: `/${to.params.locale}/calculators/${to.params.platform}/${to.params.preset}`,
      query: to.query,
      hash: to.hash
    })
  },
  {
    path: "calculator/:platform",
    redirect: (to) => ({
      path: `/${to.params.locale}/calculators/${to.params.platform}`,
      query: to.query,
      hash: to.hash
    })
  }
]

const routes = [
  {
    path: "/:locale(en|pt-br)",
    component: () => import("layouts/MainLayout.vue"),
    children: localizedChildren
  },
  {
    path: "/",
    redirect: () => `/${localeToRouteSegment(typeof window === "undefined" ? "en" : readStoredLocale())}`
  },
  {
    path: "/about",
    redirect: "/en/about"
  },
  {
    path: "/privacy-policy",
    redirect: "/en/privacy-policy"
  },
  {
    path: "/terms",
    redirect: "/en/terms"
  },
  {
    path: "/terms-of-service",
    redirect: "/en/terms"
  },
  {
    path: "/contact",
    redirect: "/en/contact"
  },
  {
    path: "/fee-assumptions",
    redirect: "/en/fee-assumptions"
  },
  {
    path: "/:shortcut(ml|shp|amz|etsy|sfy)",
    redirect: (to) => {
      const shortcutMap = {
        ml: "mercado-livre",
        shp: "shopee",
        amz: "amazon",
        etsy: "etsy",
        sfy: "shopify"
      }

      return {
        path: `/en/calculators/${shortcutMap[to.params.shortcut] || ""}`,
        query: to.query,
        hash: to.hash
      }
    }
  },
  {
    path: "/compare-marketplaces",
    redirect: "/en/compare-marketplaces"
  },
  {
    path: "/bundle-pricing-calculator",
    redirect: "/en/bundle-pricing-calculator"
  },
  {
    path: "/ad-spend-roas-calculator",
    redirect: "/en/ad-spend-roas-calculator"
  },
  {
    path: "/discount-impact-calculator",
    redirect: "/en/discount-impact-calculator"
  },
  {
    path: "/calculators/:platform/:preset",
    redirect: (to) => ({
      path: `/en/calculators/${to.params.platform}/${to.params.preset}`,
      query: to.query,
      hash: to.hash
    })
  },
  {
    path: "/calculators/:platform",
    redirect: (to) => ({
      path: `/en/calculators/${to.params.platform}`,
      query: to.query,
      hash: to.hash
    })
  },
  {
    path: "/calculator/:platform/:preset",
    redirect: (to) => ({
      path: `/en/calculators/${to.params.platform}/${to.params.preset}`,
      query: to.query,
      hash: to.hash
    })
  },
  {
    path: "/calculator/:platform",
    redirect: (to) => ({
      path: `/en/calculators/${to.params.platform}`,
      query: to.query,
      hash: to.hash
    })
  },
  {
    path: "/:catchAll(.*)*",
    component: () => import("pages/ErrorNotFound.vue")
  }
]

export default routes
