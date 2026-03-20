<template>
  <q-layout view="lHh Lpr lFf">
    <q-header
      elevated
      class="site-header text-white"
    >
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          :aria-label="t('nav.menu')"
          class="lt-md"
          @click="leftDrawerOpen = !leftDrawerOpen"
        />

        <q-toolbar-title>
          <router-link
            :to="localizedHomePath"
            class="brand-link"
          >
            <span class="brand-icon-wrap">
              <img
                src="/icons/favicon-32x32.png"
                :alt="t('brand.iconAlt')"
                class="brand-icon"
                width="20"
                height="20"
                decoding="async"
              >
            </span>
            <span class="brand-label">Pricez</span>
          </router-link>
        </q-toolbar-title>

        <div class="gt-sm row q-gutter-sm">
        <q-btn-dropdown
          flat
          dense
          no-caps
          :label="t('nav.calculators')"
          :aria-label="t('nav.calculators')"
          auto-close
        >
            <q-list
              style="min-width: 220px"
              role="menu"
            >
              <q-item
                v-for="item in calculatorNavItems"
                :key="item.to"
                clickable
                v-ripple
                :to="item.to"
                role="menuitem"
              >
                <q-item-section>{{ item.label }}</q-item-section>
              </q-item>
            </q-list>
          </q-btn-dropdown>
          <q-btn
            v-for="item in baseNavItems"
            :key="item.to"
            flat
            dense
            no-caps
            :label="item.label"
            :to="item.to"
          />
        </div>

        <q-btn-toggle
          v-model="currentLocale"
          dense
          flat
          no-caps
          class="q-ml-sm language-toggle"
          :options="languageOptions"
          toggle-color="white"
          color="white"
          text-color="white"
          :aria-label="t('language.selector')"
        />

        <q-btn
          flat
          dense
          round
          class="q-ml-sm"
          :icon="isDarkMode ? 'dark_mode' : 'light_mode'"
          :aria-label="isDarkMode ? t('theme.enableLight') : t('theme.enableDark')"
          @click="toggleDarkMode"
        >
          <q-tooltip>{{ isDarkMode ? t('theme.darkOn') : t('theme.darkOff') }}</q-tooltip>
        </q-btn>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="leftDrawerOpen"
      side="left"
      bordered
      class="lt-md"
      :aria-label="t('nav.primary')"
    >
      <q-list padding>
        <q-item-label header>{{ t('nav.calculators') }}</q-item-label>
        <q-item
          v-for="item in calculatorNavItems"
          :key="item.to"
          clickable
          v-ripple
          :to="item.to"
        >
          <q-item-section>{{ item.label }}</q-item-section>
        </q-item>

        <q-separator class="q-my-sm" />

        <q-item-label header>{{ t('nav.pages') }}</q-item-label>
        <q-item
          v-for="item in baseNavItems"
          :key="item.to"
          clickable
          v-ripple
          :to="item.to"
        >
          <q-item-section>{{ item.label }}</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>

    <q-dialog
      v-model="showCountryPrompt"
      persistent
      :maximized="$q.screen.lt.sm"
      aria-labelledby="locale-prompt-title"
      aria-describedby="locale-prompt-description"
    >
      <q-card style="max-width: 420px; width: 100%">
        <q-card-section>
          <div
            id="locale-prompt-title"
            class="text-h6"
          >
            {{ t("localePrompt.title") }}
          </div>
          <div
            id="locale-prompt-description"
            class="text-body2 text-grey-7 q-mt-sm"
          >
            {{ t("localePrompt.description") }}
          </div>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn
            flat
            no-caps
            color="primary"
            :label="t('localePrompt.english')"
            @click="applyPromptLocale('en')"
          />
          <q-btn
            unelevated
            no-caps
            color="primary"
            :label="t('localePrompt.portugueseBrazil')"
            @click="applyPromptLocale('pt-BR')"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <SiteFooter />
  </q-layout>
</template>

<script setup>
import { computed, onMounted, ref, watch } from "vue"
import { useQuasar } from "quasar"
import { useRoute, useRouter } from "vue-router"
import SiteFooter from "src/components/SiteFooter.vue"
import { calculators } from "src/data/calculators"
import { setLocale, useI18nText } from "src/i18n"
import {
  hasCompletedCountryPrompt,
  hasStoredLocalePreference,
  markCountryPromptCompleted,
  shouldPromptForLocaleSelection
} from "src/i18n/localePreference"
import { buildLocalizedPath, routeSegmentToLocale } from "src/utils/localeRouting"

const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const { t } = useI18nText()
const leftDrawerOpen = ref(false)
const showCountryPrompt = ref(false)
const isPrerendering = typeof window !== "undefined" && window.__PRERENDER_INJECTED__?.prerender === true
const isDarkMode = computed(() => $q.dark.isActive)
const routeLocale = computed(() => routeSegmentToLocale(route.params.locale))
const currentLocale = computed({
  get: () => routeLocale.value,
  set: (value) => {
    const targetPath = buildLocalizedPath(value, route.path)
    setLocale(value)
    void router.replace({
      path: targetPath,
      query: route.query,
      hash: route.hash
    })
  }
})
const localizedHomePath = computed(() => buildLocalizedPath(routeLocale.value, "/"))

const languageOptions = computed(() => [
  { label: t("language.en"), value: "en" },
  { label: t("language.ptBr"), value: "pt-BR" }
])

const baseNavItems = computed(() => [
  { label: t("nav.compare"), to: buildLocalizedPath(routeLocale.value, "/compare-marketplaces") },
  { label: t("nav.bundle"), to: buildLocalizedPath(routeLocale.value, "/bundle-pricing-calculator") },
  { label: t("nav.adSpend"), to: buildLocalizedPath(routeLocale.value, "/ad-spend-roas-calculator") },
  { label: t("nav.discount"), to: buildLocalizedPath(routeLocale.value, "/discount-impact-calculator") },
  { label: t("nav.feeAssumptions"), to: buildLocalizedPath(routeLocale.value, "/fee-assumptions") },
  { label: t("nav.about"), to: buildLocalizedPath(routeLocale.value, "/about") }
])

const calculatorNavItems = computed(() =>
  calculators.map((calculator) => ({
    label: t(`calculators.${calculator.key}.name`),
    to: buildLocalizedPath(routeLocale.value, `/calculators/${calculator.slug}`)
  }))
)

onMounted(() => {
  setLocale(routeLocale.value, { persist: false })
  const storedPreference = localStorage.getItem("pricez-theme")

  if (storedPreference === "dark") {
    $q.dark.set(true)
  } else if (storedPreference === "light") {
    $q.dark.set(false)
  }

  if (
    !isPrerendering &&
    !hasStoredLocalePreference() &&
    !hasCompletedCountryPrompt() &&
    route.path === localizedHomePath.value &&
    shouldPromptForLocaleSelection(routeLocale.value)
  ) {
    showCountryPrompt.value = true
  }
})

watch(
  () => route.params.locale,
  (value) => {
    setLocale(routeSegmentToLocale(value), { persist: false })
  },
  { immediate: true }
)

watch(isDarkMode, (value) => {
  localStorage.setItem("pricez-theme", value ? "dark" : "light")
})

function toggleDarkMode () {
  $q.dark.toggle()
}

function applyPromptLocale (value) {
  currentLocale.value = value
  markCountryPromptCompleted()
  showCountryPrompt.value = false
}
</script>

<style scoped>
.site-header {
  background: #1e50bf;
}

.brand-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: inherit;
  text-decoration: none;
}

.brand-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.brand-icon-wrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: #ffffff;
  border-radius: 8px;
}

.language-toggle {
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 8px;
}

.language-toggle :deep(.q-btn) {
  min-width: 48px;
  min-height: 44px;
  padding: 0 12px;
}

@media (max-width: 599px) {
  .brand-link {
    gap: 6px;
  }

  .brand-label {
    font-size: 0.95rem;
  }

  .brand-icon-wrap {
    width: 24px;
    height: 24px;
    border-radius: 6px;
  }

  .brand-icon {
    width: 16px;
    height: 16px;
  }

  .language-toggle {
    margin-left: 6px;
  }
}
</style>
