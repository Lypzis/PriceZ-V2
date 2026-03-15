<template>
  <ToolLayout
    :title="t('comparison.pageTitle')"
    :subtitle="t('comparison.pageDescription')"
  >
    <template #calculator-form>
      <CalculatorForm
        :title="t('comparison.formTitle')"
        :description="t('comparison.formDescription')"
        :submit-label="t('comparison.submit')"
        @submit="handleSubmit"
      >
        <div class="column q-gutter-md">
          <div class="comparison-form-grid">
            <q-input
              v-model.number="formState.salePrice"
              type="number"
              outlined
              min="0"
              step="0.01"
              :label="t('comparison.salePrice')"
              @update:model-value="handleSalePriceInput"
            />
            <q-input
              v-model.number="formState.productCost"
              type="number"
              outlined
              min="0"
              step="0.01"
              :label="t('comparison.productCost')"
            />
            <q-input
              v-model.number="formState.shipping"
              type="number"
              outlined
              min="0"
              step="0.01"
              :label="t('comparison.shipping')"
            />
          </div>

          <div
            v-if="salePriceSlider.visible"
            class="comparison-slider"
          >
            <div class="row items-center justify-between q-col-gutter-sm">
              <div class="col">
                <div class="text-subtitle2">{{ t("comparison.sliderTitle") }}</div>
                <div class="text-caption text-grey-7">
                  {{ t("comparison.sliderHint") }}
                </div>
              </div>
              <div class="col-auto text-subtitle2 text-weight-medium">
                {{ formatCurrency(salePriceSliderValue) }}
              </div>
            </div>

            <q-slider
              v-model="salePriceSliderValue"
              class="q-mt-md"
              color="primary"
              :min="salePriceSlider.min"
              :max="salePriceSlider.max"
              :step="salePriceSlider.step"
            />

            <div class="text-caption text-grey-7 q-mt-sm">
              {{ t("comparison.sliderRange", {
                min: formatCurrency(salePriceSlider.min),
                max: formatCurrency(salePriceSlider.max)
              }) }}
            </div>
          </div>

          <div class="preset-grid">
            <q-select
              v-for="calculator in calculators"
              :key="calculator.slug"
              v-model="selectedPresetIds[calculator.slug]"
              outlined
              emit-value
              map-options
              :label="t('comparison.presetLabel', { platform: t(`calculators.${calculator.key}.name`) })"
              :options="buildPresetOptions(calculator)"
            />
          </div>
        </div>
      </CalculatorForm>
    </template>

    <template #result>
      <q-card
        flat
        bordered
      >
        <q-card-section class="row items-start q-col-gutter-md">
          <div class="col">
            <div class="text-h6">{{ t("comparison.resultTitle") }}</div>
            <div class="text-body2 text-grey-7 q-mt-xs">
              {{ t("comparison.resultDescription") }}
            </div>
          </div>
          <div class="col-12 col-md-auto row q-gutter-sm">
            <q-btn
              flat
              color="primary"
              no-caps
              :disable="!canShareResult"
              :label="t('comparison.copyShareLink')"
              @click="copyShareLink"
            />
            <q-btn
              flat
              color="primary"
              no-caps
              :disable="!canShareResult"
              :label="t('comparison.copyResult')"
              @click="copyResultSummary"
            />
          </div>
          <div class="col-12 col-md-4">
            <q-select
              v-model="sortBy"
              outlined
              dense
              emit-value
              map-options
              :label="t('comparison.sortLabel')"
              :options="sortOptions"
            />
          </div>
        </q-card-section>

        <q-separator />

        <q-card-section v-if="comparisonCards.length">
          <q-card
            flat
            bordered
            class="baseline-card q-mb-lg"
          >
            <q-card-section>
              <div class="text-h6">{{ t("comparison.baselineTitle") }}</div>
              <div class="text-body2 text-grey-7 q-mt-xs">
                {{ t("comparison.baselineDescription") }}
              </div>

              <q-list class="q-mt-md">
                <q-item>
                  <q-item-section>
                    <q-item-label>{{ t("comparison.baselineRevenue") }}</q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-item-label class="text-weight-medium">
                      {{ baselineCard.revenue }}
                    </q-item-label>
                  </q-item-section>
                </q-item>
                <q-item>
                  <q-item-section>
                    <q-item-label>{{ t("comparison.baselineCosts") }}</q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-item-label class="text-weight-medium text-negative">
                      {{ baselineCard.costs }}
                    </q-item-label>
                  </q-item-section>
                </q-item>
                <q-item>
                  <q-item-section>
                    <q-item-label>{{ t("comparison.baselineProfit") }}</q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-item-label class="text-weight-medium" :class="baselineCard.profitTone">
                      {{ baselineCard.profit }}
                    </q-item-label>
                  </q-item-section>
                </q-item>
                <q-item>
                  <q-item-section>
                    <q-item-label>{{ t("comparison.baselineMargin") }}</q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-item-label class="text-weight-medium" :class="baselineCard.marginTone">
                      {{ baselineCard.margin }}
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </q-card-section>
          </q-card>

          <div class="comparison-grid">
            <q-card
              v-for="card in comparisonCards"
              :key="card.slug"
              flat
              bordered
              class="comparison-card"
            >
              <q-card-section>
                <div class="row items-start justify-between q-col-gutter-sm">
                  <div class="col">
                    <div class="text-h6">{{ card.platform }}</div>
                    <div class="text-body2 text-grey-7 q-mt-xs">
                      {{ card.preset }}
                    </div>
                  </div>
                  <div class="col-auto">
                    <q-badge
                      v-if="card.isBest"
                      color="positive"
                    >
                      {{ t("comparison.bestProfit") }}
                    </q-badge>
                  </div>
                </div>

                <q-list class="q-mt-md">
                  <q-item>
                    <q-item-section>
                      <q-item-label>{{ t("comparison.totalFees") }}</q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-item-label class="text-weight-medium text-negative">
                        {{ card.totalFees }}
                      </q-item-label>
                    </q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>
                      <q-item-label>{{ t("comparison.netProfit") }}</q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-item-label class="text-weight-medium" :class="card.profitTone">
                        {{ card.netProfit }}
                      </q-item-label>
                    </q-item-section>
                  </q-item>
                  <q-item>
                    <q-item-section>
                      <q-item-label>{{ t("comparison.profitMargin") }}</q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-item-label class="text-weight-medium" :class="card.marginTone">
                        {{ card.profitMargin }}
                      </q-item-label>
                    </q-item-section>
                  </q-item>
                </q-list>

                <div class="text-caption text-grey-7 q-mt-sm">
                  {{ t("comparison.platformFee") }}: {{ card.platformFee }}
                </div>
                <div
                  v-if="card.paymentFee !== null"
                  class="text-caption text-grey-7"
                >
                  {{ t("comparison.paymentFee") }}: {{ card.paymentFee }}
                </div>
                <div
                  v-if="card.adsFee !== null"
                  class="text-caption text-grey-7"
                >
                  {{ t("comparison.adsFee") }}: {{ card.adsFee }}
                </div>
              </q-card-section>

              <q-separator />

              <q-card-actions align="right">
                <q-btn
                  flat
                  color="primary"
                  no-caps
                  :label="t('comparison.openPreset', { platform: card.platform })"
                  :to="card.to"
                />
              </q-card-actions>
            </q-card>
          </div>
        </q-card-section>

        <q-card-section
          v-else
          class="text-grey-7"
        >
          {{ t("comparison.empty") }}
        </q-card-section>
      </q-card>
    </template>

    <template #example>
      <ExampleCalculation
        :title="t('comparison.exampleTitle')"
        :scenario="t('comparison.exampleScenario')"
        :inputs="exampleInputs"
        :result="exampleResult"
      />
    </template>

    <template #platform-info>
      <PlatformInfo
        :title="t('comparison.summaryTitle')"
        :summary="t('comparison.summary')"
        :highlights="comparisonHighlights"
      />
    </template>

    <template #faq>
      <FAQSection
        :title="t('comparison.faqTitle')"
        :items="comparisonFaqItems"
      />
    </template>
  </ToolLayout>
</template>

<script setup>
import { computed, ref, watch } from "vue"
import { copyToClipboard, useMeta, useQuasar } from "quasar"
import { useRoute, useRouter } from "vue-router"
import CalculatorForm from "src/components/CalculatorForm.vue"
import ExampleCalculation from "src/components/ExampleCalculation.vue"
import FAQSection from "src/components/FAQSection.vue"
import PlatformInfo from "src/components/PlatformInfo.vue"
import ToolLayout from "src/components/ToolLayout.vue"
import { calculators } from "src/data/calculators"
import { useI18nText } from "src/i18n"
import { buildSalePriceSliderConfig } from "src/utils/comparisonSlider"
import {
  buildComparisonShareQuery,
  hasComparisonShareQuery,
  parseComparisonShareState
} from "src/utils/comparisonShare"
import { buildLocalizedPath } from "src/utils/localeRouting"
import { buildMarketplaceComparison, sortMarketplaceComparisonEntries } from "src/utils/marketplaceComparison"
import {
  buildAlternateLocaleLinks,
  buildBreadcrumbSchema,
  buildCanonicalUrl,
  buildFaqSchema,
  buildItemListSchema,
  buildSocialMeta,
  buildStructuredDataScript,
  buildWebApplicationSchema
} from "src/utils/seo"

const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const { locale, t, tm } = useI18nText()

const formState = ref({
  salePrice: null,
  productCost: null,
  shipping: 0
})
const selectedPresetIds = ref(createDefaultPresetSelections())
const sliderReferencePrice = ref(0)
const sortBy = ref("profit")
const submitted = ref(false)

const localizedComparisonPath = computed(() => buildLocalizedPath(locale.value, "/compare-marketplaces"))
const localizedHomePath = computed(() => buildLocalizedPath(locale.value, "/"))
const alternateComparisonPaths = computed(() => ({
  en: buildLocalizedPath("en", "/compare-marketplaces"),
  "pt-BR": buildLocalizedPath("pt-BR", "/compare-marketplaces")
}))
const currencyConfig = computed(() => ({
  locale: locale.value === "pt-BR" ? "pt-BR" : "en-US",
  currency: locale.value === "pt-BR" ? "BRL" : "USD"
}))
const normalizedInputs = computed(() => ({
  salePrice: normalizeNumber(formState.value.salePrice),
  productCost: normalizeNumber(formState.value.productCost),
  shipping: normalizeNumber(formState.value.shipping)
}))
const salePriceSlider = computed(() =>
  buildSalePriceSliderConfig({
    salePrice: formState.value.salePrice,
    productCost: formState.value.productCost,
    shipping: formState.value.shipping,
    referencePrice: sliderReferencePrice.value
  })
)
const salePriceSliderValue = computed({
  get: () => salePriceSlider.value.value,
  set: (value) => {
    formState.value.salePrice = Number(value)
    enableLiveComparison()
  }
})
const comparisonEntries = computed(() =>
  buildMarketplaceComparison({
    salePrice: normalizedInputs.value.salePrice,
    cost: normalizedInputs.value.productCost,
    shipping: normalizedInputs.value.shipping,
    selectedPresetIds: selectedPresetIds.value
    })
)
const baselineMetrics = computed(() => {
  const revenue = normalizedInputs.value.salePrice
  const costs = normalizedInputs.value.productCost + normalizedInputs.value.shipping
  const profit = revenue - costs
  const margin = revenue > 0 ? (profit / revenue) * 100 : 0

  return {
    revenue,
    costs,
    profit,
    margin
  }
})
const sortedComparisonEntries = computed(() =>
  submitted.value ? sortMarketplaceComparisonEntries(comparisonEntries.value, sortBy.value) : []
)
const bestComparisonSlug = computed(() => sortedComparisonEntries.value[0]?.calculator.slug || "")
const baselineCard = computed(() => ({
  revenue: formatCurrency(baselineMetrics.value.revenue),
  costs: formatCurrency(baselineMetrics.value.costs),
  profit: formatCurrency(baselineMetrics.value.profit),
  margin: formatPercent(baselineMetrics.value.margin),
  profitTone: getToneClass(baselineMetrics.value.profit),
  marginTone: getToneClass(baselineMetrics.value.margin)
}))
const comparisonCards = computed(() =>
  sortedComparisonEntries.value.map((entry) => {
    const platform = t(`calculators.${entry.calculator.key}.name`)
    const preset = t(`calculators.${entry.calculator.key}.presets.${entry.preset.id}`)

    return {
      slug: entry.calculator.slug,
      platform,
      preset,
      totalFees: formatCurrency(entry.metrics.totalFeesValue),
      netProfit: formatCurrency(entry.metrics.realizedProfit),
      profitMargin: formatPercent(entry.metrics.profitMargin),
      platformFee: formatCurrency(entry.metrics.marketplaceFeeValue),
      paymentFee: entry.preset.paymentFeePercent > 0 ? formatCurrency(entry.metrics.paymentFeeValue) : null,
      adsFee: entry.preset.adsFeePercent > 0 ? formatCurrency(entry.metrics.adsFeeValue) : null,
      profitTone: getToneClass(entry.metrics.realizedProfit),
      marginTone: getToneClass(entry.metrics.profitMargin),
      isBest: entry.calculator.slug === bestComparisonSlug.value,
      to: buildLocalizedPath(locale.value, `/calculators/${entry.calculator.slug}/${entry.preset.id}`)
    }
  })
)
const canShareResult = computed(() => submitted.value && comparisonCards.value.length > 0)
const comparisonHighlights = computed(() => tm("comparison.highlights") || [])
const comparisonFaqItems = computed(() => tm("comparison.faqItems") || [])
const sortOptions = computed(() => [
  { label: t("comparison.sortOptions.profit"), value: "profit" },
  { label: t("comparison.sortOptions.margin"), value: "margin" },
  { label: t("comparison.sortOptions.fees"), value: "fees" }
])
const exampleInputs = computed(() => [
  `${t("comparison.salePrice")} = ${formatCompactNumber(50)}`,
  `${t("comparison.productCost")} = ${formatCompactNumber(20)}`,
  `${t("comparison.shipping")} = ${formatCompactNumber(5)}`
])
const exampleResult = computed(() => {
  const exampleRows = sortMarketplaceComparisonEntries(
    buildMarketplaceComparison({
      salePrice: 50,
      cost: 20,
      shipping: 5,
      selectedPresetIds: createDefaultPresetSelections()
    }),
    "profit"
  )

  return exampleRows
    .slice(0, 3)
    .map((entry) => {
      const platform = t(`calculators.${entry.calculator.key}.name`)
      return `${platform}: ${formatCurrency(entry.metrics.realizedProfit)}`
    })
    .join(" | ")
})
const comparisonShareQuery = computed(() =>
  buildComparisonShareQuery({
    salePrice: normalizedInputs.value.salePrice,
    productCost: normalizedInputs.value.productCost,
    shipping: normalizedInputs.value.shipping,
    sortBy: sortBy.value,
    selectedPresetIds: selectedPresetIds.value
  })
)
const comparisonShareHref = computed(() =>
  router.resolve({
    path: localizedComparisonPath.value,
    query: comparisonShareQuery.value
  }).href
)
const comparisonShareLink = computed(() => {
  if (typeof window === "undefined") {
    return comparisonShareHref.value
  }

  return `${window.location.origin}${comparisonShareHref.value}`
})
const comparisonResultSummaryText = computed(() => {
  if (!canShareResult.value) {
    return ""
  }

  const bestPlatform = comparisonCards.value[0]

  return [
    t("comparison.shareSummary.title"),
    "",
    t("comparison.shareSummary.salePrice", { value: formatCurrency(normalizedInputs.value.salePrice) }),
    t("comparison.shareSummary.productCost", { value: formatCurrency(normalizedInputs.value.productCost) }),
    t("comparison.shareSummary.shipping", { value: formatCurrency(normalizedInputs.value.shipping) }),
    t("comparison.shareSummary.sortBy", { value: getSortLabel(sortBy.value) }),
    ...(bestPlatform
      ? [
          "",
          t("comparison.shareSummary.bestPlatform", {
            platform: bestPlatform.platform,
            preset: bestPlatform.preset
          }),
          t("comparison.shareSummary.bestProfit", { profit: bestPlatform.netProfit }),
          t("comparison.shareSummary.bestMargin", { margin: bestPlatform.profitMargin })
        ]
      : []),
    "",
    ...comparisonCards.value.map((card) =>
      t("comparison.shareSummary.platformLine", {
        platform: card.platform,
        preset: card.preset,
        profit: card.netProfit,
        margin: card.profitMargin,
        fees: card.totalFees
      })
    ),
    "",
    t("comparison.shareSummary.link", { value: comparisonShareLink.value })
  ].join("\n")
})
const comparisonFaqSchema = computed(() => buildFaqSchema(comparisonFaqItems.value))
const comparisonBreadcrumbSchema = computed(() =>
  buildBreadcrumbSchema([
    { name: "PriceZ", path: localizedHomePath.value },
    { name: t("comparison.pageTitle"), path: localizedComparisonPath.value }
  ])
)
const comparisonItemListSchema = computed(() =>
  buildItemListSchema(
    calculators.map((calculator) => ({
      name: t(`calculators.${calculator.key}.name`),
      description: t(`calculators.${calculator.key}.summary`),
      path: buildLocalizedPath(locale.value, `/calculators/${calculator.slug}`)
    }))
  )
)
const comparisonAppSchema = computed(() =>
  buildWebApplicationSchema({
    name: `${t("comparison.pageTitle")} | PriceZ`,
    description: t("comparison.pageDescription"),
    path: localizedComparisonPath.value,
    inLanguage: locale.value,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Marketplace comparison calculator",
    featureList: comparisonHighlights.value,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: currencyConfig.value.currency
    }
  })
)

useMeta(() => ({
  title: `${t("comparison.pageTitle")} | PriceZ`,
  meta: {
    description: {
      name: "description",
      content: t("comparison.pageDescription")
    },
    robots: {
      name: "robots",
      content: "index,follow"
    },
    ...buildSocialMeta({
      title: `${t("comparison.pageTitle")} | PriceZ`,
      description: t("comparison.pageDescription"),
      path: localizedComparisonPath.value,
      locale: locale.value
    })
  },
  link: {
    canonical: {
      rel: "canonical",
      href: buildCanonicalUrl(localizedComparisonPath.value)
    },
    ...buildAlternateLocaleLinks(alternateComparisonPaths.value)
  },
  script: {
    comparisonAppSchema: buildStructuredDataScript("comparison-app-schema", comparisonAppSchema.value),
    comparisonBreadcrumbSchema: buildStructuredDataScript("comparison-breadcrumb-schema", comparisonBreadcrumbSchema.value),
    comparisonItemListSchema: buildStructuredDataScript("comparison-item-list-schema", comparisonItemListSchema.value),
    comparisonFaqSchema: buildStructuredDataScript("comparison-faq-schema", comparisonFaqSchema.value)
  }
}))

watch(
  () => route.fullPath,
  () => {
    syncStateFromRoute()
  },
  { immediate: true }
)

function handleSubmit () {
  const validationError = getValidationError()
  if (validationError) {
    submitted.value = false
    $q.notify({
      type: "negative",
      message: validationError
    })
    return
  }

  submitted.value = true
  $q.notify({
    type: "positive",
    position: "bottom",
    message: t("comparison.notify.done")
  })
}

async function copyShareLink () {
  if (!canShareResult.value) {
    return
  }

  try {
    await copyToClipboard(comparisonShareLink.value)
    $q.notify({
      type: "positive",
      position: "bottom",
      message: t("comparison.notify.linkCopied")
    })
  } catch {
    $q.notify({
      type: "negative",
      message: t("comparison.notify.shareFailed")
    })
  }
}

async function copyResultSummary () {
  if (!canShareResult.value) {
    return
  }

  try {
    await copyToClipboard(comparisonResultSummaryText.value)
    $q.notify({
      type: "positive",
      position: "bottom",
      message: t("comparison.notify.resultCopied")
    })
  } catch {
    $q.notify({
      type: "negative",
      message: t("comparison.notify.resultFailed")
    })
  }
}

function handleSalePriceInput (value) {
  const normalizedValue = Number(value)
  sliderReferencePrice.value = !Number.isNaN(normalizedValue) && normalizedValue > 0 ? normalizedValue : 0
}

function syncStateFromRoute () {
  formState.value = createInitialFormState()
  selectedPresetIds.value = createDefaultPresetSelections()
  sliderReferencePrice.value = 0
  sortBy.value = "profit"
  submitted.value = false

  if (!hasComparisonShareQuery(route.query)) {
    return
  }

  const sharedState = parseComparisonShareState({ query: route.query })
  if (!sharedState) {
    return
  }

  formState.value = sharedState.formState
  selectedPresetIds.value = sharedState.selectedPresetIds
  sortBy.value = sharedState.sortBy
  sliderReferencePrice.value = normalizeNumber(sharedState.formState.salePrice)
  submitted.value = !getValidationError()
}

function buildPresetOptions (calculator) {
  return calculator.presets.map((preset) => ({
    label: t(`calculators.${calculator.key}.presets.${preset.id}`),
    value: preset.id
  }))
}

function createDefaultPresetSelections () {
  return Object.fromEntries(
    calculators.map((calculator) => [calculator.slug, calculator.presets[0]?.id || ""])
  )
}

function getValidationError () {
  const requiredFields = [
    { value: formState.value.salePrice, label: t("comparison.salePrice"), required: true },
    { value: formState.value.productCost, label: t("comparison.productCost"), required: true },
    { value: formState.value.shipping, label: t("comparison.shipping"), required: false }
  ]

  const missingField = requiredFields.find(({ required, value }) => required && isBlank(value))
  if (missingField) {
    return t("comparison.notify.requiredField", { field: missingField.label })
  }

  const invalidField = requiredFields.find(({ value }) => !isBlank(value) && !isValidNonNegativeNumber(value))
  if (invalidField) {
    return t("comparison.notify.invalidField", { field: invalidField.label })
  }

  if (normalizeNumber(formState.value.salePrice) <= 0) {
    return t("comparison.notify.salePricePositive")
  }

  return ""
}

function enableLiveComparison () {
  if (getValidationError()) {
    return
  }

  submitted.value = true
}

function getSortLabel (value) {
  const option = sortOptions.value.find((item) => item.value === value)
  return option?.label || t("comparison.sortOptions.profit")
}

function formatCurrency (value) {
  const number = Number(value || 0)

  return `${currencyConfig.value.currency === "BRL" ? "R$" : "$"} ${number.toLocaleString(currencyConfig.value.locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`
}

function formatPercent (value) {
  return `${Number(value || 0).toFixed(2)}%`
}

function formatCompactNumber (value) {
  const number = Number(value || 0)
  return Number.isInteger(number) ? String(number) : number.toFixed(2).replace(/\.?0+$/, "")
}

function normalizeNumber (value) {
  const parsed = Number(value)
  if (Number.isNaN(parsed) || parsed < 0) {
    return 0
  }

  return parsed
}

function createInitialFormState () {
  return {
    salePrice: null,
    productCost: null,
    shipping: 0
  }
}

function isBlank (value) {
  return value === null || value === undefined || String(value).trim() === ""
}

function isValidNonNegativeNumber (value) {
  const parsed = Number(value)
  return !Number.isNaN(parsed) && parsed >= 0
}

function getToneClass (value) {
  if (value > 0) {
    return "comparison-value--profit"
  }

  if (value < 0) {
    return "comparison-value--danger"
  }

  return "comparison-value--neutral"
}
</script>

<style scoped>
.comparison-form-grid,
.preset-grid,
.comparison-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

.comparison-slider {
  padding: 16px;
  border: 1px solid rgba(148, 163, 184, 0.25);
  border-radius: 16px;
  background: rgba(248, 250, 252, 0.92);
}

.comparison-card {
  height: 100%;
}

.comparison-value--profit {
  color: #22c55e;
}

.comparison-value--danger {
  color: #ef4444;
}

.comparison-value--neutral {
  color: #64748b;
}

:global(.body--dark) .comparison-value--neutral {
  color: #94a3b8;
}

:global(.body--dark) .comparison-slider {
  background: rgba(15, 23, 42, 0.78);
  border-color: rgba(148, 163, 184, 0.18);
}

@media (min-width: 700px) {
  .comparison-form-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .preset-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .comparison-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .preset-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .comparison-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
