<template>
  <ToolLayout
    :title="t('adSpend.pageTitle')"
    :subtitle="t('adSpend.pageDescription')"
  >
    <template #calculator-form>
      <CalculatorForm
        :title="t('adSpend.formTitle')"
        :description="t('adSpend.formDescription')"
        :submit-label="t('adSpend.submit')"
        @submit="handleSubmit"
      >
        <div class="column q-gutter-md">
          <div class="ad-spend-form-grid">
            <q-select
              v-model="selectedPlatformSlug"
              outlined
              emit-value
              map-options
              :label="t('adSpend.platformLabel')"
              :options="platformOptions"
              @update:model-value="handlePlatformSelection"
            />
            <q-select
              v-model="selectedPresetId"
              outlined
              emit-value
              map-options
              :label="t('adSpend.presetLabel')"
              :options="presetOptions"
              @update:model-value="handlePresetSelection"
            />
          </div>

          <q-banner
            v-if="activePresetDescription"
            dense
            rounded
            class="bg-blue-1 text-primary"
          >
            <div>{{ activePresetDescription }}</div>
            <div
              v-if="activePresetNote"
              class="text-caption q-mt-xs"
            >
              {{ activePresetNote }}
            </div>
          </q-banner>

          <div class="ad-spend-form-grid">
            <q-input
              v-model.number="formState.salePrice"
              type="number"
              outlined
              min="0"
              step="0.01"
              :label="t('adSpend.salePrice')"
            />
            <q-input
              v-model.number="formState.productCost"
              type="number"
              outlined
              min="0"
              step="0.01"
              :label="t('calculator.form.productCost')"
            />
            <q-input
              v-model.number="formState.shipping"
              type="number"
              outlined
              min="0"
              step="0.01"
              :label="t('calculator.form.shipping')"
            />
            <q-input
              v-model.number="formState.targetProfit"
              type="number"
              outlined
              min="0"
              step="0.01"
              :label="t('adSpend.targetProfit')"
            />
            <q-input
              v-model.number="formState.actualAdSpend"
              type="number"
              outlined
              min="0"
              step="0.01"
              :label="t('adSpend.actualAdSpend')"
            />
          </div>

          <div class="ad-spend-form-grid">
            <q-input
              v-model.number="formState.feePercent"
              type="number"
              outlined
              min="0"
              max="99.99"
              step="0.01"
              :label="t('calculator.form.marketplaceFee')"
            />
            <q-input
              v-model.number="formState.paymentFeePercent"
              type="number"
              outlined
              min="0"
              max="99.99"
              step="0.01"
              :label="t('calculator.form.paymentFee')"
            />
            <q-input
              v-model.number="formState.adsFeePercent"
              type="number"
              outlined
              min="0"
              max="99.99"
              step="0.01"
              :label="t('adSpend.marketplaceAdsFee')"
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
        <q-card-section>
          <div class="text-h6">{{ t("adSpend.resultTitle") }}</div>
          <div class="text-body2 text-grey-7 q-mt-xs">
            {{ t("adSpend.resultDescription") }}
          </div>
        </q-card-section>

        <q-separator />

        <q-card-section v-if="submitted">
          <CalculationResult
            :title="t('adSpend.thresholdTitle')"
            :description="t('adSpend.thresholdDescription')"
            :rows="thresholdRows"
            class="q-mb-lg"
          />

          <q-banner
            v-if="warningMessage"
            dense
            rounded
            class="bg-red-1 text-negative q-mb-lg"
          >
            <div class="text-weight-medium">{{ warningMessage.title }}</div>
            <div class="text-body2 q-mt-xs">{{ warningMessage.description }}</div>
          </q-banner>

          <div class="ad-spend-results-grid">
            <CalculationResult
              :title="t('adSpend.actualScenarioTitle')"
              :description="t('adSpend.actualScenarioDescription')"
              :rows="actualRows"
            />
            <CalculationResult
              :title="t('adSpend.feeContextTitle')"
              :description="t('adSpend.feeContextDescription')"
              :rows="feeRows"
            />
          </div>
        </q-card-section>

        <q-card-section
          v-else
          class="text-grey-7"
        >
          {{ t("adSpend.empty") }}
        </q-card-section>

        <q-card-section
          v-if="canShareResult"
          class="q-pt-none"
        >
          <div class="row justify-end q-gutter-sm">
            <q-btn
              no-caps
              color="primary"
              icon="content_copy"
              :label="t('adSpend.copyResult')"
              @click="copyResultSummary"
            />
            <q-btn
              outline
              no-caps
              color="primary"
              icon="link"
              :label="t('adSpend.copyShareLink')"
              @click="copyShareLink"
            />
          </div>
        </q-card-section>
      </q-card>
    </template>

    <template #example>
      <ExampleCalculation
        :title="t('adSpend.exampleTitle')"
        :scenario="t('adSpend.exampleScenario')"
        :inputs="exampleInputs"
        :result="exampleResult"
      />
    </template>

    <template #platform-info>
      <PlatformInfo
        :title="t('adSpend.summaryTitleInfo')"
        :summary="t('adSpend.summary')"
        :highlights="adSpendHighlights"
      />
    </template>

    <template #faq>
      <FAQSection
        :title="t('adSpend.faqTitle')"
        :items="adSpendFaqItems"
      />
    </template>
  </ToolLayout>
</template>

<script setup>
import { computed, ref, watch } from "vue"
import { copyToClipboard, useMeta, useQuasar } from "quasar"
import { useRoute, useRouter } from "vue-router"
import CalculatorForm from "src/components/CalculatorForm.vue"
import CalculationResult from "src/components/CalculationResult.vue"
import ExampleCalculation from "src/components/ExampleCalculation.vue"
import FAQSection from "src/components/FAQSection.vue"
import PlatformInfo from "src/components/PlatformInfo.vue"
import ToolLayout from "src/components/ToolLayout.vue"
import { calculators, getCalculatorBySlug, getCalculatorPresetById } from "src/data/calculators"
import { useI18nText } from "src/i18n"
import { buildAdSpendRoasScenario } from "src/utils/adSpendRoas"
import {
  buildAdSpendRoasShareQuery,
  parseAdSpendRoasShareState
} from "src/utils/adSpendRoasShare"
import { buildLocalizedPath } from "src/utils/localeRouting"
import {
  buildAlternateLocaleLinks,
  buildBreadcrumbSchema,
  buildCanonicalUrl,
  buildFaqSchema,
  buildSocialMeta,
  buildStructuredDataScript,
  buildWebApplicationSchema
} from "src/utils/seo"

const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const { locale, t, tm } = useI18nText()

const defaultCalculator = calculators[0]
const selectedPlatformSlug = ref(defaultCalculator?.slug || "")
const selectedPresetId = ref(defaultCalculator?.presets[0]?.id || "custom")
const formState = ref(createInitialFormState(getCalculatorPresetById(defaultCalculator, selectedPresetId.value)))
const submitted = ref(false)

const localizedAdSpendPath = computed(() => buildLocalizedPath(locale.value, "/ad-spend-roas-calculator"))
const localizedHomePath = computed(() => buildLocalizedPath(locale.value, "/"))
const alternateAdSpendPaths = computed(() => ({
  en: buildLocalizedPath("en", "/ad-spend-roas-calculator"),
  "pt-BR": buildLocalizedPath("pt-BR", "/ad-spend-roas-calculator")
}))
const currencyConfig = computed(() => ({
  locale: locale.value === "pt-BR" ? "pt-BR" : "en-US",
  currency: locale.value === "pt-BR" ? "BRL" : "USD"
}))
const selectedCalculator = computed(() => getCalculatorBySlug(selectedPlatformSlug.value) || defaultCalculator)
const activePreset = computed(() =>
  selectedPresetId.value === "custom" ? null : getCalculatorPresetById(selectedCalculator.value, selectedPresetId.value)
)
const platformOptions = computed(() =>
  calculators.map((calculator) => ({
    label: t(`calculators.${calculator.key}.name`),
    value: calculator.slug
  }))
)
const presetOptions = computed(() => [
  ...(selectedCalculator.value?.presets || []).map((preset) => ({
    label: t(`calculators.${selectedCalculator.value.key}.presets.${preset.id}`),
    value: preset.id
  })),
  {
    label: t("calculator.preset.custom"),
    value: "custom"
  }
])
const activePresetDescription = computed(() => {
  if (selectedPresetId.value === "custom") {
    return t("calculator.preset.customDescription")
  }

  if (!selectedCalculator.value || !activePreset.value) {
    return ""
  }

  return t(`calculators.${selectedCalculator.value.key}.presetDescriptions.${activePreset.value.id}`)
})
const activePresetNote = computed(() => {
  if (selectedPresetId.value === "custom") {
    return t("calculator.preset.customNote")
  }

  if (!selectedCalculator.value || !activePreset.value) {
    return ""
  }

  return t(`calculators.${selectedCalculator.value.key}.presetNotes.${activePreset.value.id}`)
})
const normalizedFormState = computed(() => ({
  salePrice: normalizeNumber(formState.value.salePrice),
  productCost: normalizeNumber(formState.value.productCost),
  shipping: normalizeNumber(formState.value.shipping),
  feePercent: normalizeNumber(formState.value.feePercent),
  paymentFeePercent: normalizeNumber(formState.value.paymentFeePercent),
  adsFeePercent: normalizeNumber(formState.value.adsFeePercent),
  targetProfit: normalizeNumber(formState.value.targetProfit),
  actualAdSpend: normalizeNumber(formState.value.actualAdSpend)
}))
const scenario = computed(() => buildAdSpendRoasScenario(normalizedFormState.value))
const thresholdRows = computed(() => [
  {
    label: t("adSpend.profitBeforeAdSpend"),
    value: formatCurrency(scenario.value.profitBeforeAdSpend),
    tone: getToneClass(scenario.value.profitBeforeAdSpend)
  },
  {
    label: t("adSpend.targetProfit"),
    value: formatCurrency(scenario.value.targetProfit)
  },
  {
    label: t("adSpend.maxAdSpend"),
    value: formatCurrency(scenario.value.maxAdSpend),
    tone: "profit",
    featured: true
  },
  {
    label: t("adSpend.requiredRoas"),
    value: formatRoas(scenario.value.requiredRoas)
  },
  {
    label: t("adSpend.breakEvenRoas"),
    value: formatRoas(scenario.value.breakEvenRoas)
  }
])
const actualRows = computed(() => [
  {
    label: t("adSpend.actualAdSpend"),
    value: formatCurrency(scenario.value.actualAdSpend)
  },
  {
    label: t("adSpend.actualRoas"),
    value: formatRoas(scenario.value.actualRoas)
  },
  {
    label: t("adSpend.profitAfterAdSpend"),
    value: formatCurrency(scenario.value.actualProfitAfterAdSpend),
    tone: getToneClass(scenario.value.actualProfitAfterAdSpend)
  },
  {
    label: t("adSpend.marginAfterAdSpend"),
    value: formatPercent(scenario.value.actualMarginAfterAdSpend),
    tone: getToneClass(scenario.value.actualMarginAfterAdSpend)
  },
  {
    label: t("adSpend.targetProfitGap"),
    value: formatCurrency(scenario.value.targetProfitGap),
    tone: getToneClass(scenario.value.targetProfitGap)
  }
])
const feeRows = computed(() => [
  {
    label: t("adSpend.totalPlatformFees"),
    value: formatCurrency(scenario.value.platformMetrics.totalFeesValue),
    tone: "danger"
  },
  {
    label: t("adSpend.marketplaceFee"),
    value: formatCurrency(scenario.value.platformMetrics.marketplaceFeeValue)
  },
  {
    label: t("adSpend.paymentFee"),
    value: formatCurrency(scenario.value.platformMetrics.paymentFeeValue)
  },
  {
    label: t("adSpend.marketplaceAdsFeeValue"),
    value: formatCurrency(scenario.value.platformMetrics.adsFeeValue)
  }
])
const canShareResult = computed(() => submitted.value && scenario.value.salePrice > 0)
const adSpendHighlights = computed(() => tm("adSpend.highlights") || [])
const adSpendFaqItems = computed(() => tm("adSpend.faqItems") || [])
const exampleInputs = computed(() => tm("adSpend.exampleInputs") || [])
const exampleResult = computed(() => t("adSpend.exampleResult"))
const warningMessage = computed(() => {
  if (scenario.value.profitBeforeAdSpend <= scenario.value.targetProfit) {
    return {
      title: t("adSpend.warningNoBudgetTitle"),
      description: t("adSpend.warningNoBudgetDescription")
    }
  }

  if (scenario.value.actualAdSpend > scenario.value.maxAdSpend) {
    return {
      title: t("adSpend.warningSpendTooHighTitle"),
      description: t("adSpend.warningSpendTooHighDescription")
    }
  }

  return null
})
const shareQuery = computed(() =>
  buildAdSpendRoasShareQuery({
    platform: selectedPlatformSlug.value,
    preset: selectedPresetId.value,
    ...normalizedFormState.value
  })
)
const shareHref = computed(() =>
  router.resolve({
    path: localizedAdSpendPath.value,
    query: shareQuery.value
  }).href
)
const shareLink = computed(() => {
  if (typeof window === "undefined") {
    return shareHref.value
  }

  return `${window.location.origin}${shareHref.value}`
})
const resultSummaryText = computed(() => {
  if (!canShareResult.value) {
    return ""
  }

  return [
    t("adSpend.shareSummary.title", { platform: selectedPlatformName.value }),
    t("adSpend.shareSummary.salePrice", { value: formatCurrency(scenario.value.salePrice) }),
    t("adSpend.shareSummary.targetProfit", { value: formatCurrency(scenario.value.targetProfit) }),
    t("adSpend.shareSummary.profitBeforeAdSpend", { value: formatCurrency(scenario.value.profitBeforeAdSpend) }),
    t("adSpend.shareSummary.maxAdSpend", { value: formatCurrency(scenario.value.maxAdSpend) }),
    t("adSpend.shareSummary.requiredRoas", { value: formatRoas(scenario.value.requiredRoas) }),
    t("adSpend.shareSummary.actualAdSpend", { value: formatCurrency(scenario.value.actualAdSpend) }),
    t("adSpend.shareSummary.actualProfit", { value: formatCurrency(scenario.value.actualProfitAfterAdSpend) }),
    t("adSpend.shareSummary.actualMargin", { value: formatPercent(scenario.value.actualMarginAfterAdSpend) }),
    t("adSpend.shareSummary.link", { value: shareLink.value })
  ].join("\n")
})
const selectedPlatformName = computed(() =>
  selectedCalculator.value ? t(`calculators.${selectedCalculator.value.key}.name`) : t("calculator.fallbackTitle")
)
const pageTitle = computed(() => t("adSpend.pageTitle"))
const pageDescription = computed(() => t("adSpend.pageDescription"))
const faqSchema = computed(() => buildFaqSchema(adSpendFaqItems.value))
const breadcrumbSchema = computed(() =>
  buildBreadcrumbSchema([
    {
      name: t("home.overline"),
      path: localizedHomePath.value
    },
    {
      name: pageTitle.value,
      path: localizedAdSpendPath.value
    }
  ])
)
const webApplicationSchema = computed(() =>
  buildWebApplicationSchema({
    name: `${pageTitle.value} | PriceZ`,
    description: pageDescription.value,
    path: localizedAdSpendPath.value,
    inLanguage: locale.value,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Ad spend and ROAS calculator",
    featureList: adSpendHighlights.value,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: currencyConfig.value.currency
    }
  })
)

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
      path: localizedAdSpendPath.value,
      locale: locale.value
    })
  },
  link: {
    canonical: {
      rel: "canonical",
      href: buildCanonicalUrl(localizedAdSpendPath.value)
    },
    ...buildAlternateLocaleLinks(alternateAdSpendPaths.value)
  },
  script: {
    breadcrumbSchema: buildStructuredDataScript("ad-spend-breadcrumb-schema", breadcrumbSchema.value),
    faqSchema: buildStructuredDataScript("ad-spend-faq-schema", faqSchema.value),
    webApplicationSchema: buildStructuredDataScript("ad-spend-web-application-schema", webApplicationSchema.value)
  }
}))

watch(
  () => route.fullPath,
  () => {
    syncStateFromRoute()
  },
  { immediate: true }
)

function syncStateFromRoute () {
  resetState()

  const shared = parseAdSpendRoasShareState({ query: route.query })
  if (!shared) {
    return
  }

  selectedPlatformSlug.value = getCalculatorBySlug(shared.platform)?.slug || defaultCalculator.slug
  selectedPresetId.value = shared.preset || "custom"
  applyPresetSelection(selectedPresetId.value, { preserveManualFields: false })
  formState.value = {
    ...formState.value,
    ...shared.formState
  }
  submitted.value = scenario.value.salePrice > 0
}

function handlePlatformSelection (value) {
  selectedPlatformSlug.value = value
  selectedPresetId.value = selectedCalculator.value?.presets[0]?.id || "custom"
  applyPresetSelection(selectedPresetId.value)
}

function handlePresetSelection (value) {
  selectedPresetId.value = value
  applyPresetSelection(value)
}

function applyPresetSelection (value, { preserveManualFields = true } = {}) {
  if (value === "custom") {
    if (!preserveManualFields) {
      formState.value = createInitialFormState()
    }
    return
  }

  const preset = getCalculatorPresetById(selectedCalculator.value, value)
  if (!preset) {
    return
  }

  formState.value = {
    salePrice: preserveManualFields ? formState.value.salePrice : 0,
    productCost: preserveManualFields ? formState.value.productCost : 0,
    shipping: preserveManualFields ? formState.value.shipping : 0,
    targetProfit: preserveManualFields ? formState.value.targetProfit : 0,
    actualAdSpend: preserveManualFields ? formState.value.actualAdSpend : 0,
    feePercent: normalizeNumber(preset.feePercent),
    paymentFeePercent: normalizeNumber(preset.paymentFeePercent),
    adsFeePercent: normalizeNumber(preset.adsFeePercent)
  }
}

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
    message: t("adSpend.notify.done")
  })
}

async function copyShareLink () {
  try {
    await copyToClipboard(shareLink.value)
    $q.notify({
      type: "positive",
      position: "bottom",
      message: t("adSpend.notify.linkCopied")
    })
  } catch {
    $q.notify({
      type: "negative",
      message: t("adSpend.notify.shareFailed")
    })
  }
}

async function copyResultSummary () {
  try {
    await copyToClipboard(resultSummaryText.value)
    $q.notify({
      type: "positive",
      position: "bottom",
      message: t("adSpend.notify.resultCopied")
    })
  } catch {
    $q.notify({
      type: "negative",
      message: t("adSpend.notify.resultFailed")
    })
  }
}

function getValidationError () {
  const requiredFields = [
    { value: formState.value.salePrice, label: t("adSpend.salePrice") },
    { value: formState.value.productCost, label: t("calculator.form.productCost") },
    { value: formState.value.feePercent, label: t("calculator.form.marketplaceFee") }
  ]

  const missingField = requiredFields.find(({ value }) => value === "" || value === null || value === undefined)
  if (missingField) {
    return t("calculator.notify.requiredField", { field: missingField.label })
  }

  const invalidFields = [
    { value: formState.value.salePrice, label: t("adSpend.salePrice") },
    { value: formState.value.productCost, label: t("calculator.form.productCost") },
    { value: formState.value.shipping, label: t("calculator.form.shipping") },
    { value: formState.value.feePercent, label: t("calculator.form.marketplaceFee") },
    { value: formState.value.paymentFeePercent, label: t("calculator.form.paymentFee") },
    { value: formState.value.adsFeePercent, label: t("adSpend.marketplaceAdsFee") },
    { value: formState.value.targetProfit, label: t("adSpend.targetProfit") },
    { value: formState.value.actualAdSpend, label: t("adSpend.actualAdSpend") }
  ].find(({ value }) => !isValidNonNegativeNumber(value))

  if (invalidFields) {
    return t("calculator.notify.invalidNumberField", { field: invalidFields.label })
  }

  if (normalizeNumber(formState.value.salePrice) <= 0) {
    return t("adSpend.notify.salePricePositive")
  }

  const totalFeePercent =
    normalizeNumber(formState.value.feePercent) +
    normalizeNumber(formState.value.paymentFeePercent) +
    normalizeNumber(formState.value.adsFeePercent)

  if (totalFeePercent >= 100) {
    return t("calculator.notify.totalFeeTooHigh")
  }

  return ""
}

function resetState () {
  selectedPlatformSlug.value = defaultCalculator.slug
  selectedPresetId.value = defaultCalculator.presets[0]?.id || "custom"
  formState.value = createInitialFormState(getCalculatorPresetById(defaultCalculator, selectedPresetId.value))
  submitted.value = false
}

function createInitialFormState (preset = null) {
  return {
    salePrice: 0,
    productCost: 0,
    shipping: 0,
    feePercent: normalizeNumber(preset?.feePercent),
    paymentFeePercent: normalizeNumber(preset?.paymentFeePercent),
    adsFeePercent: normalizeNumber(preset?.adsFeePercent),
    targetProfit: 0,
    actualAdSpend: 0
  }
}

function formatCurrency (value) {
  const number = Number(value || 0)
  const { locale: localeCode, currency } = currencyConfig.value
  const formattedNumber = number.toLocaleString(localeCode, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })

  return `${currency === "BRL" ? "R$" : "$"} ${formattedNumber}`
}

function formatPercent (value) {
  return `${Number(value || 0).toFixed(2)}%`
}

function formatRoas (value) {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return t("adSpend.notAvailable")
  }

  return `${Number(value).toFixed(2)}x`
}

function getToneClass (value) {
  if (value > 0) {
    return "profit"
  }

  if (value < 0) {
    return "danger"
  }

  return "neutral"
}

function normalizeNumber (value) {
  const parsed = Number(value)
  if (Number.isNaN(parsed) || parsed < 0) {
    return 0
  }

  return parsed
}

function isValidNonNegativeNumber (value) {
  const parsed = Number(value)
  return !Number.isNaN(parsed) && parsed >= 0
}
</script>

<style scoped>
.ad-spend-form-grid {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}

.ad-spend-results-grid {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
}
</style>
