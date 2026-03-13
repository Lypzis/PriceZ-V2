import {
  COUNTRY_PROMPT_STORAGE_KEY,
  LOCALE_STORAGE_KEY,
  hasCompletedCountryPrompt,
  hasStoredLocalePreference,
  markCountryPromptCompleted,
  normalizeLocale,
  persistLocale,
  readStoredLocale
} from "src/i18n/localePreference"

describe("localePreference", () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it("normalizes Portuguese locales to pt-BR", () => {
    expect(normalizeLocale("pt")).toBe("pt-BR")
    expect(normalizeLocale("pt-PT")).toBe("pt-BR")
  })

  it("falls back to navigator language when no stored locale exists", () => {
    const originalLanguage = window.navigator.language

    Object.defineProperty(window.navigator, "language", {
      configurable: true,
      value: "pt-BR"
    })

    expect(readStoredLocale()).toBe("pt-BR")

    Object.defineProperty(window.navigator, "language", {
      configurable: true,
      value: originalLanguage
    })
  })

  it("tracks stored locale preference", () => {
    expect(hasStoredLocalePreference()).toBe(false)

    persistLocale("en")

    expect(localStorage.getItem(LOCALE_STORAGE_KEY)).toBe("en")
    expect(hasStoredLocalePreference()).toBe(true)
    expect(readStoredLocale()).toBe("en")
  })

  it("tracks completion of the country prompt", () => {
    expect(hasCompletedCountryPrompt()).toBe(false)

    markCountryPromptCompleted()

    expect(localStorage.getItem(COUNTRY_PROMPT_STORAGE_KEY)).toBe("true")
    expect(hasCompletedCountryPrompt()).toBe(true)
  })
})
