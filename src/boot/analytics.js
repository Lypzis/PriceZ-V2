import { boot } from "quasar/wrappers"

const GA_MEASUREMENT_ID = "G-5TJ3DX6EPR"

function trackPageView (route) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return
  }

  const pagePath = route.fullPath || route.path || "/"

  window.gtag("config", GA_MEASUREMENT_ID, {
    page_path: pagePath,
    page_location: `${window.location.origin}${pagePath}`,
    page_title: document.title
  })
}

export default boot(({ router }) => {
  if (typeof window === "undefined") {
    return
  }

  let hasTrackedInitialPage = false

  router.isReady().then(() => {
    if (!hasTrackedInitialPage) {
      hasTrackedInitialPage = true
      trackPageView(router.currentRoute.value)
    }
  })

  router.afterEach((to, from) => {
    if (!hasTrackedInitialPage) {
      hasTrackedInitialPage = true
      trackPageView(to)
      return
    }

    if (to.fullPath !== from.fullPath) {
      trackPageView(to)
    }
  })
})
