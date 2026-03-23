<template>
  <ToolLayout
    :title="t('feeAssumptions.pageTitle')"
    :subtitle="t('feeAssumptions.pageDescription')"
  >
    <template #result>
      <q-card
        flat
        bordered
      >
        <q-card-section>
          <div class="text-h6">{{ t("feeAssumptions.referenceTitle") }}</div>
          <p class="text-body2 text-grey-7 q-mt-sm q-mb-none">
            {{ t("feeAssumptions.referenceDescription") }}
          </p>
        </q-card-section>
      </q-card>
    </template>

    <template #platform-info>
      <PlatformInfo
        :title="t('feeAssumptions.methodologyTitle')"
        :summary="t('feeAssumptions.methodologySummary')"
        :highlights="methodologyHighlights"
      />
    </template>

    <template #faq>
      <FAQSection
        :title="t('feeAssumptions.faqTitle')"
        :items="faqItems"
      />
    </template>

    <section class="column">
      <q-card
        v-for="entry in assumptionEntries"
        :key="entry.slug"
        flat
        bordered
        class="q-mb-lg"
      >
        <q-card-section class="row items-start justify-between q-col-gutter-md">
          <div class="col">
            <h2 class="text-h6 q-my-none">{{ entry.platformName }}</h2>
            <p class="text-body2 text-grey-7 q-mt-sm q-mb-none">
              {{ entry.summary }}
            </p>
          </div>

          <div class="col-auto">
            <q-badge
              outline
              color="primary"
              class="q-px-sm q-py-xs"
            >
              {{ t("feeAssumptions.lastReviewed", { date: formatDate(entry.lastReviewed) }) }}
            </q-badge>
          </div>
        </q-card-section>

        <q-separator />

        <q-card-section>
          <div class="assumption-grid">
            <q-card
              v-for="preset in entry.presets"
              :key="preset.id"
              flat
              bordered
              class="assumption-card"
            >
              <q-card-section>
                <div class="text-subtitle1 text-weight-medium">
                  {{ preset.label }}
                </div>
                <p class="text-body2 text-grey-7 q-mt-sm q-mb-lg">
                  {{ preset.description }}
                </p>

                <div class="column q-gutter-sm text-body2">
                  <div class="row justify-between q-gutter-sm">
                    <span class="text-grey-7">{{ t("feeAssumptions.marketplaceFee") }}</span>
                    <strong>{{ formatPercent(preset.feePercent) }}</strong>
                  </div>
                  <div class="row justify-between q-gutter-sm">
                    <span class="text-grey-7">{{ t("feeAssumptions.paymentFee") }}</span>
                    <strong>{{ formatPercent(preset.paymentFeePercent) }}</strong>
                  </div>
                  <div class="row justify-between q-gutter-sm">
                    <span class="text-grey-7">{{ t("feeAssumptions.adsFee") }}</span>
                    <strong>{{ formatPercent(preset.adsFeePercent) }}</strong>
                  </div>
                  <div class="row justify-between q-gutter-sm">
                    <span class="text-grey-7">{{ t("feeAssumptions.totalFees") }}</span>
                    <strong>{{ formatPercent(preset.totalFeePercent) }}</strong>
                  </div>
                </div>

                <q-banner
                  dense
                  rounded
                  class="bg-blue-1 text-primary q-mt-md"
                >
                  <div>{{ preset.note }}</div>
                </q-banner>
              </q-card-section>

              <q-separator />

              <q-card-actions align="right">
                <q-btn
                  flat
                  color="primary"
                  no-caps
                  :label="t('feeAssumptions.openPresetCalculator')"
                  :to="preset.to"
                />
              </q-card-actions>
            </q-card>
          </div>
        </q-card-section>
      </q-card>
    </section>
  </ToolLayout>
</template>

<script setup>
import { computed } from "vue"
import { useMeta } from "quasar"
import FAQSection from "src/components/FAQSection.vue"
import PlatformInfo from "src/components/PlatformInfo.vue"
import ToolLayout from "src/components/ToolLayout.vue"
import { calculators, getCalculatorPresetSlug } from "src/data/calculators"
import { feeAssumptions } from "src/data/feeAssumptions"
import { useI18nText } from "src/i18n"
import { buildLocalizedPath } from "src/utils/localeRouting"
import {
  buildAlternateLocaleLinks,
  buildBreadcrumbSchema,
  buildCanonicalUrl,
  buildFaqSchema,
  buildItemListSchema,
  buildSocialMeta,
  buildStructuredDataScript
} from "src/utils/seo"

const { locale, t, tm } = useI18nText()

const localizedFeeAssumptionsPath = computed(() => buildLocalizedPath(locale.value, "/fee-assumptions"))
const localizedHomePath = computed(() => buildLocalizedPath(locale.value, "/"))
const alternatePaths = computed(() => ({
  en: buildLocalizedPath("en", "/fee-assumptions"),
  "pt-BR": buildLocalizedPath("pt-BR", "/fee-assumptions")
}))
const methodologyHighlights = computed(() => tm("feeAssumptions.methodologyHighlights") || [])
const faqItems = computed(() => tm("feeAssumptions.faqItems") || [])
const assumptionEntries = computed(() =>
  calculators
    .map((calculator) => {
      const reviewEntry = feeAssumptions.find((item) => item.slug === calculator.slug)
      if (!reviewEntry) {
        return null
      }

      return {
        slug: calculator.slug,
        platformName: t(`calculators.${calculator.key}.name`),
        summary: t(`feeAssumptions.platforms.${calculator.key}.summary`),
        lastReviewed: reviewEntry.lastReviewed,
        presets: calculator.presets.map((preset) => ({
          id: preset.id,
          label: t(`calculators.${calculator.key}.presets.${preset.id}`),
          description: t(`calculators.${calculator.key}.presetDescriptions.${preset.id}`),
          note: t(`calculators.${calculator.key}.presetNotes.${preset.id}`),
          feePercent: preset.feePercent,
          paymentFeePercent: preset.paymentFeePercent,
          adsFeePercent: preset.adsFeePercent,
          totalFeePercent: preset.feePercent + preset.paymentFeePercent + preset.adsFeePercent,
          to: buildLocalizedPath(locale.value, `/calculators/${calculator.slug}/${getCalculatorPresetSlug(calculator, preset.id)}`)
        }))
      }
    })
    .filter(Boolean)
)

const pageTitle = computed(() => t("feeAssumptions.pageTitle"))
const pageDescription = computed(() => t("feeAssumptions.pageDescription"))
const itemListSchema = computed(() =>
  buildItemListSchema(
    assumptionEntries.value.flatMap((entry) =>
      entry.presets.map((preset) => ({
        name: `${entry.platformName} ${preset.label}`,
        description: preset.description,
        path: preset.to
      }))
    )
  )
)
const breadcrumbSchema = computed(() =>
  buildBreadcrumbSchema([
    { name: t("home.overline"), path: localizedHomePath.value },
    { name: pageTitle.value, path: localizedFeeAssumptionsPath.value }
  ])
)
const faqSchema = computed(() => buildFaqSchema(faqItems.value))

useMeta(() => ({
  title: `${pageTitle.value} | PriceZ`,
  meta: {
    description: {
      name: "description",
      content: pageDescription.value
    },
    ...buildSocialMeta({
      title: `${pageTitle.value} | PriceZ`,
      description: pageDescription.value,
      path: localizedFeeAssumptionsPath.value,
      locale: locale.value
    })
  },
  link: {
    canonical: {
      rel: "canonical",
      href: buildCanonicalUrl(localizedFeeAssumptionsPath.value)
    },
    ...buildAlternateLocaleLinks(alternatePaths.value)
  },
  script: {
    breadcrumbSchema: buildStructuredDataScript("fee-assumptions-breadcrumb-schema", breadcrumbSchema.value),
    faqSchema: buildStructuredDataScript("fee-assumptions-faq-schema", faqSchema.value),
    itemListSchema: buildStructuredDataScript("fee-assumptions-item-list-schema", itemListSchema.value)
  }
}))

function formatPercent (value) {
  return `${Number(value || 0).toFixed(2)}%`
}

function formatDate (value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return value
  }

  return date.toLocaleDateString(locale.value === "pt-BR" ? "pt-BR" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  })
}
</script>

<style scoped>
.assumption-grid {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
}

.assumption-card {
  height: 100%;
}
</style>
