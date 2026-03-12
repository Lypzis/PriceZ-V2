import { ref } from "vue"
import { messages } from "./messages"

const STORAGE_KEY = "pricez-locale"
const DEFAULT_LOCALE = "en"
const SUPPORTED_LOCALES = ["en", "pt-BR"]

function getPathValue (obj, path) {
  return path.split(".").reduce((current, key) => {
    if (current && typeof current === "object" && key in current) {
      return current[key]
    }
    return undefined
  }, obj)
}

function interpolate (template, params) {
  return template.replace(/\{(\w+)\}/g, (match, key) => {
    if (!(key in params)) {
      return match
    }
    return String(params[key])
  })
}

function normalizeLocale (value) {
  const localeValue = String(value || "").trim()

  if (SUPPORTED_LOCALES.includes(localeValue)) {
    return localeValue
  }

  const lower = localeValue.toLowerCase()
  if (lower.startsWith("pt")) {
    return "pt-BR"
  }

  return DEFAULT_LOCALE
}

function readStoredLocale () {
  if (typeof window === "undefined") {
    return DEFAULT_LOCALE
  }

  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored) {
    return normalizeLocale(stored)
  }

  return normalizeLocale(window.navigator.language)
}

const locale = ref(readStoredLocale())

function applyHtmlLang (value) {
  if (typeof document === "undefined") {
    return
  }

  document.documentElement.setAttribute("lang", value)
}

function persistLocale (value) {
  if (typeof window === "undefined") {
    return
  }

  window.localStorage.setItem(STORAGE_KEY, value)
}

function resolveMessage (key) {
  const currentLocaleMessage = getPathValue(messages[locale.value], key)
  if (currentLocaleMessage !== undefined) {
    return currentLocaleMessage
  }

  return getPathValue(messages[DEFAULT_LOCALE], key)
}

export function setLocale (value) {
  const normalized = normalizeLocale(value)
  locale.value = normalized
  persistLocale(normalized)
  applyHtmlLang(normalized)
}

export function t (key, params = {}) {
  const value = resolveMessage(key)
  if (typeof value !== "string") {
    return key
  }

  return interpolate(value, params)
}

export function tm (key) {
  return resolveMessage(key)
}

export function useI18nText () {
  return {
    locale,
    setLocale,
    t,
    tm
  }
}

applyHtmlLang(locale.value)

export const availableLocales = SUPPORTED_LOCALES
