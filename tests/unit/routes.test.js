import routes from "src/router/routes"

function getMainChildren () {
  const mainRoute = routes.find((route) => route.path === "/:locale(en|pt-br)")
  return mainRoute?.children || []
}

describe("router routes", () => {
  it("includes marketplace comparison route", () => {
    const comparisonRoute = getMainChildren().find((route) => route.path === "compare-marketplaces")
    expect(comparisonRoute).toBeTruthy()
  })

  it("includes discount impact route", () => {
    const discountRoute = getMainChildren().find((route) => route.path === "discount-impact-calculator")
    expect(discountRoute).toBeTruthy()
  })

  it("includes bundle pricing route", () => {
    const bundleRoute = getMainChildren().find((route) => route.path === "bundle-pricing-calculator")
    expect(bundleRoute).toBeTruthy()
  })

  it("includes fee assumptions route", () => {
    const feeAssumptionsRoute = getMainChildren().find((route) => route.path === "fee-assumptions")
    expect(feeAssumptionsRoute).toBeTruthy()
  })

  it("includes ad spend / ROAS route", () => {
    const adSpendRoute = getMainChildren().find((route) => route.path === "ad-spend-roas-calculator")
    expect(adSpendRoute).toBeTruthy()
  })

  it("includes dynamic calculators route", () => {
    const calculatorsRoute = getMainChildren().find((route) => route.path === "calculators/:platform")
    expect(calculatorsRoute).toBeTruthy()
  })

  it("redirects /calculator/:platform to /calculators/:platform", () => {
    const legacyRoute = getMainChildren().find((route) => route.path === "calculator/:platform")
    expect(typeof legacyRoute?.redirect).toBe("function")
    expect(legacyRoute.redirect({
      params: { locale: "en", platform: "amazon" },
      query: {},
      hash: ""
    })).toEqual({
      path: "/en/calculators/amazon",
      query: {},
      hash: ""
    })
  })

  it("redirects /terms-of-service to /terms", () => {
    const legacyTermsRoute = getMainChildren().find((route) => route.path === "terms-of-service")
    expect(typeof legacyTermsRoute?.redirect).toBe("function")
    expect(legacyTermsRoute.redirect({ params: { locale: "pt-br" } })).toBe("/pt-br/terms")
  })

  it("redirects / using the stored locale on the client", () => {
    window.localStorage.setItem("pricez-locale", "pt-BR")

    const rootRoute = routes.find((route) => route.path === "/")
    expect(typeof rootRoute?.redirect).toBe("function")
    expect(rootRoute.redirect()).toBe("/pt-br")
  })

  it("redirects /compare-marketplaces to localized comparison tool", () => {
    const redirectRoute = routes.find((route) => route.path === "/compare-marketplaces")
    expect(redirectRoute?.redirect).toBe("/en/compare-marketplaces")
  })

  it("redirects /bundle-pricing-calculator to localized bundle tool", () => {
    const redirectRoute = routes.find((route) => route.path === "/bundle-pricing-calculator")
    expect(redirectRoute?.redirect).toBe("/en/bundle-pricing-calculator")
  })

  it("redirects /fee-assumptions to localized fee-assumptions page", () => {
    const redirectRoute = routes.find((route) => route.path === "/fee-assumptions")
    expect(redirectRoute?.redirect).toBe("/en/fee-assumptions")
  })

  it("redirects /ad-spend-roas-calculator to localized ad-spend tool", () => {
    const redirectRoute = routes.find((route) => route.path === "/ad-spend-roas-calculator")
    expect(redirectRoute?.redirect).toBe("/en/ad-spend-roas-calculator")
  })

  it("redirects /discount-impact-calculator to localized discount tool", () => {
    const redirectRoute = routes.find((route) => route.path === "/discount-impact-calculator")
    expect(redirectRoute?.redirect).toBe("/en/discount-impact-calculator")
  })
})
