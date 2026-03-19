<template>
  <ToolLayout
    :title="t('bundle.pageTitle')"
    :subtitle="t('bundle.pageDescription')"
  >
    <template #calculator-form>
      <CalculatorForm
        :title="t('bundle.formTitle')"
        :description="t('bundle.formDescription')"
        :submit-label="t('bundle.submit')"
        @submit="handleSubmit"
      >
        <div class="column q-gutter-md">
          <div class="bundle-form-grid">
            <q-select
              v-model="selectedPlatformSlug"
              outlined
              emit-value
              map-options
              :label="t('bundle.platformLabel')"
              :options="platformOptions"
              @update:model-value="handlePlatformSelection"
            />
            <q-select
              v-model="selectedPresetId"
              outlined
              emit-value
              map-options
              :label="t('bundle.presetLabel')"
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

          <div class="bundle-items">
            <div class="row items-center justify-between q-mb-sm">
              <div>
                <div class="text-subtitle1">{{ t("bundle.itemsTitle") }}</div>
                <div class="text-caption text-grey-7">{{ t("bundle.itemsHint") }}</div>
              </div>
              <q-btn
                flat
                color="primary"
                no-caps
                icon="add"
                :label="t('bundle.addItem')"
                @click="addItem"
              />
            </div>

            <q-card
              v-for="(item, index) in items"
              :key="item.id"
              flat
              bordered
              class="bundle-item-card q-mb-sm"
            >
              <q-card-section class="bundle-item-grid">
                <q-input
                  v-model="item.name"
                  outlined
                  :label="t('bundle.itemName')"
                />
                <q-input
                  v-model.number="item.unitCost"
                  type="number"
                  outlined
                  min="0"
                  step="0.01"
                  :label="t('bundle.unitCost')"
                />
                <q-input
                  v-model.number="item.quantity"
                  type="number"
                  outlined
                  min="1"
                  step="1"
                  :label="t('bundle.quantity')"
                />
                <div class="bundle-item-actions">
                  <div class="text-caption text-grey-7 q-mb-xs">
                    {{ t("bundle.lineCost") }}
                  </div>
                  <div class="text-body2 text-weight-medium">
                    {{ formatCurrency(getLineCost(item)) }}
                  </div>
                  <q-btn
                    v-if="items.length > 1"
                    flat
                    color="negative"
                    no-caps
                    class="q-mt-sm"
                    icon="delete"
                    :label="t('bundle.removeItem')"
                    @click="removeItem(index)"
                  />
                </div>
              </q-card-section>
            </q-card>
          </div>

          <div class="bundle-form-grid">
            <q-input
              v-model.number="formState.shipping"
              type="number"
              outlined
              min="0"
              step="0.01"
              :label="t('bundle.sharedShipping')"
            />
            <q-input
              v-model.number="formState.desiredProfit"
              type="number"
              outlined
              min="0"
              step="0.01"
              :label="t('bundle.desiredProfit')"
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
        <q-card-section>
          <div class="text-h6">{{ t("bundle.resultTitle") }}</div>
          <div class="text-body2 text-grey-7 q-mt-xs">
            {{ t("bundle.resultDescription") }}
          </div>
        </q-card-section>

        <q-separator />

        <q-card-section v-if="submitted">
          <q-card
            flat
            bordered
            class="q-mb-lg"
          >
            <q-card-section>
              <div class="text-subtitle1">{{ t("bundle.breakdownTitle") }}</div>
              <div class="text-caption text-grey-7 q-mt-xs">{{ t("bundle.breakdownDescription") }}</div>

              <q-list class="q-mt-md">
                <q-item
                  v-for="item in scenario.items"
                  :key="item.id"
                >
                  <q-item-section>
                    <q-item-label>{{ item.name || t("bundle.unnamedItem") }}</q-item-label>
                    <q-item-label caption>
                      {{ t("bundle.itemSummary", {
                        quantity: item.quantity,
                        unitCost: formatCurrency(item.unitCost)
                      }) }}
                    </q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-item-label class="text-weight-medium">
                      {{ formatCurrency(item.lineCost) }}
                    </q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
            </q-card-section>
          </q-card>

          <CalculationResult
            :title="t('bundle.summaryTitle')"
            :description="t('bundle.summaryDescription')"
            :rows="resultRows"
          />
        </q-card-section>

        <q-card-section
          v-else
          class="text-grey-7"
        >
          {{ t("bundle.empty") }}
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
              :label="t('bundle.copyResult')"
              @click="copyResultSummary"
            />
            <q-btn
              outline
              no-caps
              color="primary"
              icon="link"
              :label="t('bundle.copyShareLink')"
              @click="copyShareLink"
            />
          </div>
        </q-card-section>
      </q-card>
    </template>

    <template #example>
      <ExampleCalculation
        :title="t('bundle.exampleTitle')"
        :scenario="t('bundle.exampleScenario')"
        :inputs="exampleInputs"
        :result="exampleResult"
      />
    </template>

    <template #platform-info>
      <PlatformInfo
        :title="t('bundle.summaryTitleInfo')"
        :summary="t('bundle.summary')"
        :highlights="bundleHighlights"
      />
    </template>

    <template #faq>
      <FAQSection
        :title="t('bundle.faqTitle')"
        :items="bundleFaqItems"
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
import { buildBundlePricingScenario } from "src/utils/bundlePricing"
import {
  buildBundlePricingShareQuery,
  hasBundlePricingShareQuery,
  parseBundlePricingShareState
} from "src/utils/bundlePricingShare"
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
const items = ref(createInitialItems())
const submitted = ref(false)

const localizedBundlePath = computed(() => buildLocalizedPath(locale.value, "/bundle-pricing-calculator"))
const localizedHomePath = computed(() => buildLocalizedPath(locale.value, "/"))
const alternateBundlePaths = computed(() => ({
  en: buildLocalizedPath("en", "/bundle-pricing-calculator"),
  "pt-BR": buildLocalizedPath("pt-BR", "/bundle-pricing-calculator")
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
const normalizedInputs = computed(() => ({
  shipping: normalizeNumber(formState.value.shipping),
  desiredProfit: normalizeNumber(formState.value.desiredProfit),
  feePercent: normalizeNumber(formState.value.feePercent),
  paymentFeePercent: normalizeNumber(formState.value.paymentFeePercent),
  adsFeePercent: normalizeNumber(formState.value.adsFeePercent)
}))
const scenario = computed(() =>
  buildBundlePricingScenario({
    items: items.value,
    shipping: normalizedInputs.value.shipping,
    desiredProfit: normalizedInputs.value.desiredProfit,
    feePercent: normalizedInputs.value.feePercent,
    paymentFeePercent: normalizedInputs.value.paymentFeePercent,
    adsFeePercent: normalizedInputs.value.adsFeePercent
  })
)
const resultRows = computed(() => [
  {
    label: t("bundle.bundleSubtotalCost"),
    value: formatCurrency(scenario.value.bundleSubtotalCost)
  },
  {
    label: t("bundle.totalUnits"),
    value: formatNumber(scenario.value.totalUnits)
  },
  {
    label: t("bundle.totalCostWithShipping"),
    value: formatCurrency(scenario.value.totalCostWithShipping)
  },
  {
    label: t("calculator.result.requiredPrice"),
    value: formatCurrency(scenario.value.metrics.recommendedPrice),
    tone: "profit",
    featured: true
  },
  {
    label: t("calculator.result.totalFees"),
    value: formatCurrency(
      scenario.value.metrics.marketplaceFeeValue +
      scenario.value.metrics.paymentFeeValue +
      scenario.value.metrics.adsFeeValue
    ),
    tone: "danger"
  },
  {
    label: t("calculator.result.expectedProfit"),
    value: formatCurrency(scenario.value.metrics.realizedProfit),
    tone: getToneClass(scenario.value.metrics.realizedProfit)
  },
  {
    label: t("calculator.result.profitMargin"),
    value: formatPercent(scenario.value.metrics.profitMargin),
    tone: getToneClass(scenario.value.metrics.profitMargin)
  },
  {
    label: t("bundle.effectiveUnitPrice"),
    value: formatCurrency(scenario.value.effectiveUnitPrice)
  }
])
const canShareResult = computed(() => submitted.value && scenario.value.metrics.recommendedPrice > 0)
const bundleHighlights = computed(() => tm("bundle.highlights") || [])
const bundleFaqItems = computed(() => tm("bundle.faqItems") || [])
const exampleInputs = computed(() => tm("bundle.exampleInputs") || [])
const exampleResult = computed(() => t("bundle.exampleResult"))
const shareQuery = computed(() =>
  buildBundlePricingShareQuery({
    platform: selectedPlatformSlug.value,
    presetId: selectedPresetId.value,
    items: items.value,
    shipping: normalizedInputs.value.shipping,
    desiredProfit: normalizedInputs.value.desiredProfit,
    feePercent: normalizedInputs.value.feePercent,
    paymentFeePercent: normalizedInputs.value.paymentFeePercent,
    adsFeePercent: normalizedInputs.value.adsFeePercent
  })
)
const shareHref = computed(() =>
  router.resolve({
    path: localizedBundlePath.value,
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
    t("bundle.shareSummary.title", { platform: selectedPlatformName.value }),
    "",
    ...scenario.value.items.map((item) =>
      t("bundle.shareSummary.item", {
        name: item.name || t("bundle.unnamedItem"),
        quantity: item.quantity,
        unitCost: formatCurrency(item.unitCost),
        total: formatCurrency(item.lineCost)
      })
    ),
    "",
    t("bundle.shareSummary.shipping", { value: formatCurrency(normalizedInputs.value.shipping) }),
    t("bundle.shareSummary.profitTarget", { value: formatCurrency(normalizedInputs.value.desiredProfit) }),
    t("bundle.shareSummary.requiredPrice", { value: formatCurrency(scenario.value.metrics.recommendedPrice) }),
    t("bundle.shareSummary.totalFees", {
      value: formatCurrency(
        scenario.value.metrics.marketplaceFeeValue +
        scenario.value.metrics.paymentFeeValue +
        scenario.value.metrics.adsFeeValue
      )
    }),
    t("bundle.shareSummary.profit", { value: formatCurrency(scenario.value.metrics.realizedProfit) }),
    t("bundle.shareSummary.margin", { value: formatPercent(scenario.value.metrics.profitMargin) }),
    t("bundle.shareSummary.perUnit", { value: formatCurrency(scenario.value.effectiveUnitPrice) }),
    "",
    t("bundle.shareSummary.link", { value: shareLink.value })
  ].join("\n")
})
const selectedPlatformName = computed(() =>
  selectedCalculator.value ? t(`calculators.${selectedCalculator.value.key}.name`) : t("calculator.fallbackTitle")
)
const pageTitle = computed(() => t("bundle.pageTitle"))
const pageDescription = computed(() => t("bundle.pageDescription"))
const faqSchema = computed(() => buildFaqSchema(bundleFaqItems.value))
const breadcrumbSchema = computed(() =>
  buildBreadcrumbSchema([
    {
      name: t("home.overline"),
      path: localizedHomePath.value
    },
    {
      name: pageTitle.value,
      path: localizedBundlePath.value
    }
  ])
)
const webApplicationSchema = computed(() =>
  buildWebApplicationSchema({
    name: pageTitle.value,
    description: pageDescription.value,
    path: localizedBundlePath.value,
    locale: locale.value,
    category: "FinanceApplication"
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
      path: localizedBundlePath.value,
      locale: locale.value
    })
  },
  link: {
    canonical: {
      rel: "canonical",
      href: buildCanonicalUrl(localizedBundlePath.value)
    },
    ...buildAlternateLocaleLinks(alternateBundlePaths.value)
  },
  script: {
    breadcrumbSchema: buildStructuredDataScript("bundle-breadcrumb-schema", breadcrumbSchema.value),
    faqSchema: buildStructuredDataScript("bundle-faq-schema", faqSchema.value),
    webApplicationSchema: buildStructuredDataScript("bundle-web-application-schema", webApplicationSchema.value)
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

  if (!hasBundlePricingShareQuery(route.query)) {
    return
  }

  const shared = parseBundlePricingShareState(route.query)
  selectedPlatformSlug.value = getCalculatorBySlug(shared.platform)?.slug || defaultCalculator.slug
  selectedPresetId.value = shared.presetId || "custom"

  applyPresetSelection(selectedPresetId.value, { preserveManualFees: false })

  formState.value = {
    shipping: shared.shipping,
    desiredProfit: shared.desiredProfit,
    feePercent: shared.feePercent,
    paymentFeePercent: shared.paymentFeePercent,
    adsFeePercent: shared.adsFeePercent
  }
  items.value = shared.items.length ? shared.items : createInitialItems()
  submitted.value = scenario.value.items.length > 0 && scenario.value.metrics.recommendedPrice > 0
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

function applyPresetSelection (value, { preserveManualFees = true } = {}) {
  if (value === "custom") {
    if (!preserveManualFees) {
      formState.value = createInitialFormState()
    }
    return
  }

  const preset = getCalculatorPresetById(selectedCalculator.value, value)
  if (!preset) {
    return
  }

  formState.value = {
    shipping: preserveManualFees ? formState.value.shipping : 0,
    desiredProfit: preserveManualFees ? formState.value.desiredProfit : 0,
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
    message: t("bundle.notify.done")
  })
}

function addItem () {
  items.value.push(createLineItem())
}

function removeItem (index) {
  if (items.value.length <= 1) {
    return
  }

  items.value.splice(index, 1)
}

function getLineCost (item) {
  return normalizeNumber(item.unitCost) * normalizeQuantity(item.quantity)
}

async function copyShareLink () {
  try {
    await copyToClipboard(shareLink.value)
    $q.notify({
      type: "positive",
      position: "bottom",
      message: t("bundle.notify.linkCopied")
    })
  } catch {
    $q.notify({
      type: "negative",
      message: t("bundle.notify.shareFailed")
    })
  }
}

async function copyResultSummary () {
  try {
    await copyToClipboard(resultSummaryText.value)
    $q.notify({
      type: "positive",
      position: "bottom",
      message: t("bundle.notify.resultCopied")
    })
  } catch {
    $q.notify({
      type: "negative",
      message: t("bundle.notify.resultFailed")
    })
  }
}

function getValidationError () {
  if (!scenario.value.items.length) {
    return t("bundle.notify.addAtLeastOneItem")
  }

  const invalidItem = items.value.find((item) => !item.name || !isValidNonNegativeNumber(item.unitCost) || !isValidPositiveInteger(item.quantity))
  if (invalidItem) {
    return t("bundle.notify.invalidItem")
  }

  const numericFields = [
    { value: formState.value.shipping, label: t("bundle.sharedShipping") },
    { value: formState.value.desiredProfit, label: t("bundle.desiredProfit") },
    { value: formState.value.feePercent, label: t("calculator.form.marketplaceFee") },
    { value: formState.value.paymentFeePercent, label: t("calculator.form.paymentFee") },
    { value: formState.value.adsFeePercent, label: t("calculator.form.adsFee") }
  ]

  const invalidField = numericFields.find(({ value }) => !isValidNonNegativeNumber(value))
  if (invalidField) {
    return t("calculator.notify.invalidNumberField", { field: invalidField.label })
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
  items.value = createInitialItems()
  submitted.value = false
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

function formatNumber (value) {
  return Number(value || 0).toLocaleString(currencyConfig.value.locale)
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

function createInitialFormState (preset = null) {
  return {
    shipping: 0,
    desiredProfit: 0,
    feePercent: normalizeNumber(preset?.feePercent),
    paymentFeePercent: normalizeNumber(preset?.paymentFeePercent),
    adsFeePercent: normalizeNumber(preset?.adsFeePercent)
  }
}

function createInitialItems () {
  return [
    createLineItem({
      name: "",
      unitCost: 0,
      quantity: 1
    })
  ]
}

function createLineItem (value = {}) {
  return {
    id: `item-${Math.random().toString(36).slice(2, 10)}`,
    name: value.name || "",
    unitCost: value.unitCost ?? 0,
    quantity: value.quantity ?? 1
  }
}

function normalizeNumber (value) {
  const parsed = Number(value)
  if (Number.isNaN(parsed) || parsed < 0) {
    return 0
  }

  return parsed
}

function normalizeQuantity (value) {
  const parsed = Math.floor(Number(value))
  if (Number.isNaN(parsed) || parsed < 0) {
    return 0
  }

  return parsed
}

function isValidNonNegativeNumber (value) {
  const parsed = Number(value)
  return !Number.isNaN(parsed) && parsed >= 0
}

function isValidPositiveInteger (value) {
  const parsed = Math.floor(Number(value))
  return !Number.isNaN(parsed) && parsed > 0
}
</script>

<style scoped>
.bundle-form-grid {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}

.bundle-item-grid {
  display: grid;
  gap: 16px;
  grid-template-columns: minmax(200px, 2fr) repeat(2, minmax(120px, 1fr)) minmax(140px, 1fr);
  align-items: start;
}

.bundle-item-actions {
  min-width: 0;
}

@media (max-width: 900px) {
  .bundle-item-grid {
    grid-template-columns: 1fr;
  }
}
</style>
