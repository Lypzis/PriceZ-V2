import { LOCALE_STORAGE_KEY } from "src/i18n/localePreference"
import { setLocale, t } from "src/i18n"

describe("i18n", () => {
  beforeEach(() => {
    localStorage.clear()
    setLocale("en", { persist: false })
  })

  it("can update the active locale without persisting a preference", () => {
    setLocale("pt-BR", { persist: false })

    expect(localStorage.getItem(LOCALE_STORAGE_KEY)).toBe(null)
    expect(document.documentElement.getAttribute("lang")).toBe("pt-BR")
    expect(t("home.overline")).toBe("PriceZ")
  })
})
