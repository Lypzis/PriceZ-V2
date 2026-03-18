<template>
  <ToolLayout
    :title="t('discount.pageTitle')"
    :subtitle="t('discount.pageDescription')"
  >
    <template #calculator-form>
      <CalculatorForm
        :title="t('discount.formTitle')"
        :description="t('discount.formDescription')"
        :submit-label="t('discount.submit')"
        @submit="handleSubmit"
      >
        <div class="column q-gutter-md">
          <div class="discount-form-grid">
            <q-select
              v-model="selectedPlatformSlug"
              outlined
              emit-value
              map-options
              :label="t('discount.platformLabel')"
              :options="platformOptions"
              @update:model-value="handlePlatformSelection"
            />
            <q-select
              v-model="selectedPresetId"
              outlined
              emit-value
              map-options
              :label="t('discount.presetLabel')"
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

          <div class="discount-form-grid">
            <q-input
              v-model.number="formState.salePrice"
              type="number"
              outlined
              min="0"
              step="0.01"
              :label="t('discount.salePrice')"
            />
            <q-select
              v-model="formState.discountMode"
              outlined
              emit-value
              map-options
              :label="t('discount.discountModeLabel')"
              :options="discountModeOptions"
            />
            <q-input
              v-model.number="formState.discountValue"
              type="number"
              outlined
              min="0"
              step="0.01"
              :label="discountValueLabel"
            />
          </div>

          <div
            v-if="formState.discountMode === 'percent'"
            class="discount-quick-actions"
          >
            <div class="text-caption text-grey-7">
              {{ t("discount.quickDiscountHint") }}
            </div>
            <div class="row q-gutter-sm">
              <q-btn
                v-for="value in quickDiscountValues"
                :key="value"
                flat
                color="primary"
                no-caps
                :label="`${value}%`"
                @click="applyQuickDiscount(value)"
              />
            </div>
          </div>

          <div class="discount-form-grid">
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
              :label="t('calculator.form.adsFee')"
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
            <div class="text-h6">{{ t("discount.resultTitle") }}</div>
            <div class="text-body2 text-grey-7 q-mt-xs">
              {{ t("discount.resultDescription") }}
            </div>
          </div>
        </q-card-section>

        <q-separator />

        <q-card-section v-if="submitted">
          <CalculationResult
            :title="t('discount.summaryTitle')"
            :description="t('discount.summaryDescription')"
            :rows="summaryRows"
            class="q-mb-lg"
          />

          <q-banner
            v-if="scenario.discountedMetrics.realizedProfit < 0"
            dense
            rounded
            class="bg-red-1 text-negative q-mb-lg"
          >
            <div class="text-weight-medium">{{ t("discount.warningTitle") }}</div>
            <div class="text-body2 q-mt-xs">{{ t("discount.warningDescription") }}</div>
          </q-banner>

          <div class="discount-results-grid">
            <CalculationResult
              :title="t('discount.beforeTitle')"
              :description="t('discount.beforeDescription')"
              :rows="beforeRows"
            />
            <CalculationResult
              :title="t('discount.afterTitle')"
              :description="t('discount.afterDescription')"
              :rows="afterRows"
            />
            <CalculationResult
              :title="t('discount.impactTitle')"
              :description="t('discount.impactDescription')"
              :rows="impactRows"
            />
          </div>
        </q-card-section>

        <q-card-section
          v-else
          class="text-grey-7"
        >
          {{ t("discount.empty") }}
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
              :label="t('discount.copyResult')"
              @click="copyResultSummary"
            />
            <q-btn
              outline
              no-caps
              color="primary"
              icon="link"
              :label="t('discount.copyShareLink')"
              @click="copyShareLink"
            />
          </div>
        </q-card-section>
      </q-card>
    </template>

    <template #example>
      <ExampleCalculation
        :title="t('discount.exampleTitle')"
        :scenario="t('discount.exampleScenario')"
        :inputs="exampleInputs"
        :result="exampleResult"
      />
    </template>

    <template #platform-info>
      <PlatformInfo
        :title="t('discount.summaryTitleInfo')"
        :summary="t('discount.summary')"
        :highlights="discountHighlights"
      />
    </template>

    <template #faq>
      <FAQSection
        :title="t('discount.faqTitle')"
        :items="discountFaqItems"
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
import { buildDiscountImpactScenario } from "src/utils/discountImpact"
import {
  buildDiscountImpactShareQuery,
  hasDiscountImpactShareQuery,
  parseDiscountImpactShareState
} from "src/utils/discountImpactShare"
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

const quickDiscountValues = [5, 10, 15, 20]

const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const { locale, t, tm } = useI18nText()

const defaultCalculator = calculators[0]
const selectedPlatformSlug = ref(defaultCalculator?.slug || "")
const selectedPresetId = ref(defaultCalculator?.presets[0]?.id || "custom")
const formState = ref(createInitialFormState(getCalculatorPresetById(defaultCalculator, selectedPresetId.value)))
const submitted = ref(false)

const localizedDiscountPath = computed(() => buildLocalizedPath(locale.value, "/discount-impact-calculator"))
const localizedHomePath = computed(() => buildLocalizedPath(locale.value, "/"))
const alternateDiscountPaths = computed(() => ({
  en: buildLocalizedPath("en", "/discount-impact-calculator"),
  "pt-BR": buildLocalizedPath("pt-BR", "/discount-impact-calculator")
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
const discountModeOptions = computed(() => [
  { label: t("discount.discountModes.percent"), value: "percent" },
  { label: t("discount.discountModes.amount"), value: "amount" }
])
const discountValueLabel = computed(() =>
  formState.value.discountMode === "amount" ? t("discount.discountAmountInput") : t("discount.discountPercent")
)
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
const normalizedInputs = computed(() => ({
  salePrice: normalizeNumber(formState.value.salePrice),
  discountValue: normalizeNumber(formState.value.discountValue),
  productCost: normalizeNumber(formState.value.productCost),
  shipping: normalizeNumber(formState.value.shipping),
  feePercent: normalizeNumber(formState.value.feePercent),
  paymentFeePercent: normalizeNumber(formState.value.paymentFeePercent),
  adsFeePercent: normalizeNumber(formState.value.adsFeePercent)
}))
const scenario = computed(() =>
  buildDiscountImpactScenario({
    salePrice: normalizedInputs.value.salePrice,
    productCost: normalizedInputs.value.productCost,
    shipping: normalizedInputs.value.shipping,
    feePercent: normalizedInputs.value.feePercent,
    paymentFeePercent: normalizedInputs.value.paymentFeePercent,
    adsFeePercent: normalizedInputs.value.adsFeePercent,
    discountMode: formState.value.discountMode,
    discountValue: normalizedInputs.value.discountValue
  })
)
const summaryRows = computed(() => [
  {
    label: t("discount.originalPrice"),
    value: formatCurrency(scenario.value.originalPrice),
    featured: true
  },
  {
    label: t("discount.discountedPrice"),
    value: formatCurrency(scenario.value.discountedPrice),
    featured: true
  },
  {
    label: t("discount.discountAmount"),
    value: formatCurrency(scenario.value.discountAmount)
  },
  {
    label: t("discount.effectiveDiscount"),
    value: formatPercent(scenario.value.effectiveDiscountPercent)
  },
  {
    label: t("discount.breakEvenPrice"),
    value: formatCurrency(scenario.value.breakEvenPrice)
  },
  {
    label: t("discount.breakEvenDiscount"),
    value: `${formatCurrency(scenario.value.breakEvenDiscountAmount)} (${formatPercent(scenario.value.breakEvenDiscountPercent)})`
  }
])
const beforeRows = computed(() =>
  buildResultRows(t("discount.originalPrice"), scenario.value.originalPrice, scenario.value.originalMetrics)
)
const afterRows = computed(() =>
  buildResultRows(t("discount.discountedPrice"), scenario.value.discountedPrice, scenario.value.discountedMetrics)
)
const impactRows = computed(() => [
  {
    label: t("discount.feeDelta"),
    value: formatSignedCurrency(scenario.value.deltas.totalFeesValue),
    tone: "neutral"
  },
  {
    label: t("discount.profitDelta"),
    value: formatSignedCurrency(scenario.value.deltas.realizedProfit),
    tone: getValueTone(scenario.value.deltas.realizedProfit)
  },
  {
    label: t("discount.marginDelta"),
    value: formatSignedPercent(scenario.value.deltas.profitMargin),
    tone: getValueTone(scenario.value.deltas.profitMargin)
  }
])
const canShareResult = computed(() => submitted.value && !getValidationError())
const selectedPresetLabel = computed(() => {
  if (selectedPresetId.value === "custom") {
    return t("calculator.preset.custom")
  }

  return selectedCalculator.value
    ? t(`calculators.${selectedCalculator.value.key}.presets.${selectedPresetId.value}`)
    : t("calculator.preset.custom")
})
const discountHighlights = computed(() => tm("discount.highlights") || [])
const discountFaqItems = computed(() => tm("discount.faqItems") || [])
const exampleInputs = computed(() => [
  `${t("discount.salePrice")} = ${formatCompactNumber(100)}`,
  `${t("discount.discountPercent")} = 15%`,
  `${t("calculator.form.productCost")} = ${formatCompactNumber(45)}`,
  `${t("calculator.form.shipping")} = ${formatCompactNumber(5)}`
])
const exampleResult = computed(() => {
  const exampleScenario = buildDiscountImpactScenario({
    salePrice: 100,
    productCost: 45,
    shipping: 5,
    feePercent: 15,
    discountMode: "percent",
    discountValue: 15
  })

  return [
    `${t("discount.discountedPrice")}: ${formatCurrency(exampleScenario.discountedPrice)}`,
    `${t("discount.netProfit")}: ${formatCurrency(exampleScenario.originalMetrics.realizedProfit)} -> ${formatCurrency(exampleScenario.discountedMetrics.realizedProfit)}`,
    `${t("discount.profitMargin")}: ${formatPercent(exampleScenario.originalMetrics.profitMargin)} -> ${formatPercent(exampleScenario.discountedMetrics.profitMargin)}`
  ].join(" | ")
})
const shareQuery = computed(() =>
  buildDiscountImpactShareQuery({
    platform: selectedPlatformSlug.value,
    preset: selectedPresetId.value,
    salePrice: normalizedInputs.value.salePrice,
    discountMode: formState.value.discountMode,
    discountValue: normalizedInputs.value.discountValue,
    productCost: normalizedInputs.value.productCost,
    shipping: normalizedInputs.value.shipping,
    feePercent: normalizedInputs.value.feePercent,
    paymentFeePercent: normalizedInputs.value.paymentFeePercent,
    adsFeePercent: normalizedInputs.value.adsFeePercent
  })
)
const shareHref = computed(() =>
  router.resolve({
    path: localizedDiscountPath.value,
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
    t("discount.shareSummary.title"),
    "",
    t("discount.shareSummary.platform", { value: t(`calculators.${selectedCalculator.value.key}.name`) }),
    t("discount.shareSummary.preset", { value: selectedPresetLabel.value }),
    t("discount.shareSummary.originalPrice", { value: formatCurrency(scenario.value.originalPrice) }),
    t("discount.shareSummary.discountedPrice", { value: formatCurrency(scenario.value.discountedPrice) }),
    t("discount.shareSummary.discountAmount", { value: formatCurrency(scenario.value.discountAmount) }),
    t("discount.shareSummary.breakEvenDiscount", {
      value: `${formatCurrency(scenario.value.breakEvenDiscountAmount)} (${formatPercent(scenario.value.breakEvenDiscountPercent)})`
    }),
    t("discount.shareSummary.originalProfit", { value: formatCurrency(scenario.value.originalMetrics.realizedProfit) }),
    t("discount.shareSummary.discountedProfit", { value: formatCurrency(scenario.value.discountedMetrics.realizedProfit) }),
    t("discount.shareSummary.originalMargin", { value: formatPercent(scenario.value.originalMetrics.profitMargin) }),
    t("discount.shareSummary.discountedMargin", { value: formatPercent(scenario.value.discountedMetrics.profitMargin) }),
    "",
    t("discount.shareSummary.link", { value: shareLink.value })
  ].join("\n")
})
const discountFaqSchema = computed(() => buildFaqSchema(discountFaqItems.value))
const discountBreadcrumbSchema = computed(() =>
  buildBreadcrumbSchema([
    { name: "PriceZ", path: localizedHomePath.value },
    { name: t("discount.pageTitle"), path: localizedDiscountPath.value }
  ])
)
const discountAppSchema = computed(() =>
  buildWebApplicationSchema({
    name: `${t("discount.pageTitle")} | PriceZ`,
    description: t("discount.pageDescription"),
    path: localizedDiscountPath.value,
    inLanguage: locale.value,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Discount impact calculator",
    featureList: discountHighlights.value,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: currencyConfig.value.currency
    }
  })
)

useMeta(() => ({
  title: `${t("discount.pageTitle")} | PriceZ`,
  meta: {
    description: {
      name: "description",
      content: t("discount.pageDescription")
    },
    robots: {
      name: "robots",
      content: "index,follow"
    },
    ...buildSocialMeta({
      title: `${t("discount.pageTitle")} | PriceZ`,
      description: t("discount.pageDescription"),
      path: localizedDiscountPath.value,
      locale: locale.value
    })
  },
  link: {
    canonical: {
      rel: "canonical",
      href: buildCanonicalUrl(localizedDiscountPath.value)
    },
    ...buildAlternateLocaleLinks(alternateDiscountPaths.value)
  },
  script: {
    discountAppSchema: buildStructuredDataScript("discount-app-schema", discountAppSchema.value),
    discountBreadcrumbSchema: buildStructuredDataScript("discount-breadcrumb-schema", discountBreadcrumbSchema.value),
    discountFaqSchema: buildStructuredDataScript("discount-faq-schema", discountFaqSchema.value)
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
    message: t("discount.notify.done")
  })
}

async function copyShareLink () {
  if (!canShareResult.value) {
    return
  }

  try {
    await copyToClipboard(shareLink.value)
    $q.notify({
      type: "positive",
      position: "bottom",
      message: t("discount.notify.linkCopied")
    })
  } catch {
    $q.notify({
      type: "negative",
      message: t("discount.notify.shareFailed")
    })
  }
}

async function copyResultSummary () {
  if (!canShareResult.value) {
    return
  }

  try {
    await copyToClipboard(resultSummaryText.value)
    $q.notify({
      type: "positive",
      position: "bottom",
      message: t("discount.notify.resultCopied")
    })
  } catch {
    $q.notify({
      type: "negative",
      message: t("discount.notify.resultFailed")
    })
  }
}

function handlePlatformSelection (value) {
  const calculator = getCalculatorBySlug(value) || defaultCalculator
  const nextPresetId = calculator?.presets[0]?.id || "custom"

  selectedPlatformSlug.value = calculator?.slug || defaultCalculator?.slug || ""
  selectedPresetId.value = nextPresetId
  applyPresetToForm(getCalculatorPresetById(calculator, nextPresetId))
}

function handlePresetSelection (value) {
  selectedPresetId.value = value

  if (value === "custom") {
    return
  }

  applyPresetToForm(getCalculatorPresetById(selectedCalculator.value, value))
}

function applyQuickDiscount (value) {
  formState.value.discountMode = "percent"
  formState.value.discountValue = value
}

function syncStateFromRoute () {
  resetState()

  if (!hasDiscountImpactShareQuery(route.query)) {
    return
  }

  const sharedState = parseDiscountImpactShareState({ query: route.query })
  if (!sharedState) {
    return
  }

  const calculator = getCalculatorBySlug(sharedState.platform) || defaultCalculator
  const preset = sharedState.preset === "custom"
    ? null
    : getCalculatorPresetById(calculator, sharedState.preset)

  selectedPlatformSlug.value = calculator?.slug || defaultCalculator?.slug || ""
  selectedPresetId.value = sharedState.preset
  formState.value = {
    ...createInitialFormState(preset),
    ...sharedState.formState,
    feePercent: sharedState.formState.feePercent ?? Number(preset?.feePercent || 0),
    paymentFeePercent: sharedState.formState.paymentFeePercent ?? Number(preset?.paymentFeePercent || 0),
    adsFeePercent: sharedState.formState.adsFeePercent ?? Number(preset?.adsFeePercent || 0)
  }
  submitted.value = !getValidationError()
}

function resetState () {
  const initialPreset = getCalculatorPresetById(defaultCalculator, defaultCalculator?.presets[0]?.id)
  selectedPlatformSlug.value = defaultCalculator?.slug || ""
  selectedPresetId.value = defaultCalculator?.presets[0]?.id || "custom"
  formState.value = createInitialFormState(initialPreset)
  submitted.value = false
}

function applyPresetToForm (preset) {
  if (!preset) {
    return
  }

  formState.value = {
    ...formState.value,
    feePercent: Number(preset.feePercent || 0),
    paymentFeePercent: Number(preset.paymentFeePercent || 0),
    adsFeePercent: Number(preset.adsFeePercent || 0)
  }
}

function buildResultRows (priceLabel, price, metrics) {
  return [
    {
      label: priceLabel,
      value: formatCurrency(price),
      featured: true
    },
    {
      label: t("discount.totalFees"),
      value: formatCurrency(metrics.totalFeesValue),
      tone: "danger"
    },
    {
      label: t("discount.netProfit"),
      value: formatCurrency(metrics.realizedProfit),
      tone: getValueTone(metrics.realizedProfit)
    },
    {
      label: t("discount.profitMargin"),
      value: formatPercent(metrics.profitMargin),
      tone: getValueTone(metrics.profitMargin)
    },
    {
      kind: "divider"
    },
    {
      label: t("discount.marketplaceFee"),
      value: formatCurrency(metrics.marketplaceFeeValue)
    },
    {
      label: t("discount.paymentFee"),
      value: formatCurrency(metrics.paymentFeeValue)
    },
    {
      label: t("discount.adsFee"),
      value: formatCurrency(metrics.adsFeeValue)
    }
  ]
}

function getValidationError () {
  const requiredFields = [
    { value: formState.value.salePrice, label: t("discount.salePrice") },
    { value: formState.value.discountValue, label: discountValueLabel.value },
    { value: formState.value.productCost, label: t("calculator.form.productCost") }
  ]
  const optionalFields = [
    { value: formState.value.shipping, label: t("calculator.form.shipping") },
    { value: formState.value.feePercent, label: t("calculator.form.marketplaceFee") },
    { value: formState.value.paymentFeePercent, label: t("calculator.form.paymentFee") },
    { value: formState.value.adsFeePercent, label: t("calculator.form.adsFee") }
  ]

  const missingField = requiredFields.find(({ value }) => isBlank(value))
  if (missingField) {
    return t("discount.notify.requiredField", { field: missingField.label })
  }

  const invalidField = [...requiredFields, ...optionalFields]
    .find(({ value }) => !isBlank(value) && !isValidNonNegativeNumber(value))
  if (invalidField) {
    return t("discount.notify.invalidField", { field: invalidField.label })
  }

  if (normalizeNumber(formState.value.salePrice) <= 0) {
    return t("discount.notify.salePricePositive")
  }

  if (formState.value.discountMode === "percent" && normalizeNumber(formState.value.discountValue) >= 100) {
    return t("discount.notify.discountPercentRange")
  }

  if (formState.value.discountMode === "amount" &&
    normalizeNumber(formState.value.discountValue) >= normalizeNumber(formState.value.salePrice)
  ) {
    return t("discount.notify.discountAmountRange")
  }

  if (scenario.value.discountedPrice <= 0) {
    return t("discount.notify.discountedPricePositive")
  }

  const totalFeePercent =
    normalizeNumber(formState.value.feePercent) +
    normalizeNumber(formState.value.paymentFeePercent) +
    normalizeNumber(formState.value.adsFeePercent)

  if (totalFeePercent >= 100) {
    return t("discount.notify.totalFeeRange")
  }

  return ""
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

function formatSignedCurrency (value) {
  const number = Number(value || 0)
  const sign = number > 0 ? "+" : ""
  return `${sign}${formatCurrency(number)}`
}

function formatSignedPercent (value) {
  const number = Number(value || 0)
  const sign = number > 0 ? "+" : ""
  return `${sign}${number.toFixed(2)}%`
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

function isBlank (value) {
  return value === null || value === undefined || String(value).trim() === ""
}

function isValidNonNegativeNumber (value) {
  const parsed = Number(value)
  return !Number.isNaN(parsed) && parsed >= 0
}

function getValueTone (value) {
  if (value > 0) {
    return "profit"
  }

  if (value < 0) {
    return "danger"
  }

  return "neutral"
}

function createInitialFormState (preset = null) {
  return {
    salePrice: null,
    discountMode: "percent",
    discountValue: 10,
    productCost: null,
    shipping: 0,
    feePercent: Number(preset?.feePercent || 0),
    paymentFeePercent: Number(preset?.paymentFeePercent || 0),
    adsFeePercent: Number(preset?.adsFeePercent || 0)
  }
}
</script>

<style scoped>
.discount-form-grid,
.discount-results-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

.discount-quick-actions {
  display: grid;
  gap: 8px;
}

@media (min-width: 700px) {
  .discount-form-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .discount-results-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .discount-results-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
