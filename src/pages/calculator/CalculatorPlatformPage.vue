<template>
  <ToolLayout
    v-if="calculator"
    :title="pageTitle"
    :subtitle="pageDescription"
  >
    <template #calculator-form>
      <CalculatorForm
        :title="t('calculator.form.title')"
        :description="t('calculator.form.description')"
        @submit="handleSubmit"
      >
        <template #header-actions>
          <div class="column items-end">
            <q-toggle
              v-model="optionalFields.shipping"
              dense
              color="primary"
              :label="t('calculator.form.includeShipping')"
            />
            <q-toggle
              v-model="optionalFields.paymentFee"
              dense
              color="primary"
              :label="t('calculator.form.includePaymentFee')"
            />
            <q-toggle
              v-model="optionalFields.adsFee"
              dense
              color="primary"
              :label="t('calculator.form.includeAdsFee')"
            />
          </div>
        </template>

        <div class="column q-gutter-md">
          <q-input
            v-model.number="formState.productCost"
            type="number"
            :label="t('calculator.form.productCost')"
            outlined
            min="0"
            step="0.01"
          />
          <q-input
            v-if="optionalFields.shipping"
            v-model.number="formState.shipping"
            type="number"
            :label="t('calculator.form.shipping')"
            outlined
            min="0"
            step="0.01"
          />
          <q-input
            v-model.number="formState.feePercent"
            type="number"
            :label="t('calculator.form.marketplaceFee')"
            outlined
            min="0"
            max="99.99"
            step="0.01"
          />
          <q-input
            v-if="optionalFields.paymentFee"
            v-model.number="formState.paymentFeePercent"
            type="number"
            :label="t('calculator.form.paymentFee')"
            outlined
            min="0"
            max="99.99"
            step="0.01"
          />
          <q-input
            v-if="optionalFields.adsFee"
            v-model.number="formState.adsFeePercent"
            type="number"
            :label="t('calculator.form.adsFee')"
            outlined
            min="0"
            max="99.99"
            step="0.01"
          />
          <q-input
            v-model.number="formState.desiredProfit"
            type="number"
            :label="t('calculator.form.desiredProfit')"
            outlined
            min="0"
            step="0.01"
          />
        </div>
      </CalculatorForm>
    </template>

    <template #result>
      <div class="column q-gutter-sm">
        <CalculationResult
          :title="t('calculator.result.title')"
          :description="t('calculator.result.description')"
          :rows="resultRows"
        />
        <div
          v-if="canShareResult"
          class="row justify-end q-gutter-sm"
        >
          <q-btn
            no-caps
            color="primary"
            icon="content_copy"
            :label="t('calculator.result.copyResult')"
            @click="copyResultSummary"
          />
          <q-btn
            outline
            no-caps
            color="primary"
            icon="link"
            :label="t('calculator.result.copyShareLink')"
            @click="copyShareLink"
          />
        </div>
      </div>
    </template>

    <template #example>
      <ExampleCalculation
        :title="t('calculator.example.title')"
        :scenario="exampleScenario"
        :inputs="exampleInputs"
        :result="exampleResult"
      >
        <div class="q-mt-md">
          <div class="text-subtitle2 q-mb-xs">{{ t("calculator.example.compute") }}</div>
          <div class="text-body2 text-grey-8">{{ t("calculator.example.line1") }}</div>
          <div class="text-body2 text-grey-8">{{ t("calculator.example.line2") }}</div>
          <div class="text-body2 text-grey-8">{{ t("calculator.example.line3") }}</div>
        </div>

        <div class="q-mt-md">
          <div class="text-subtitle2 q-mb-xs">{{ t("calculator.example.verify") }}</div>
          <div class="text-body2 text-grey-8">{{ t("calculator.example.feeLine") }}</div>
          <div class="text-body2 text-grey-8">{{ t("calculator.example.profitLine") }}</div>
          <div class="text-body2 text-positive text-weight-medium">{{ t("calculator.example.correct") }}</div>
        </div>
      </ExampleCalculation>
    </template>

    <template #platform-info>
      <PlatformInfo
        :title="t('calculator.platformInfoTitle')"
        :summary="marketplaceSummary"
        :highlights="platformHighlights"
      >
        <p
          v-if="marketplaceNotice"
          class="text-caption text-grey-7 q-mt-md q-mb-none"
        >
          {{ marketplaceNotice }}
        </p>
      </PlatformInfo>
    </template>

    <template #faq>
      <FAQSection
        :title="t('calculator.faqTitle')"
        :items="faqItems"
      />
    </template>
  </ToolLayout>

  <ToolLayout
    v-else
    :title="t('calculator.fallbackTitle')"
  >
    <q-banner
      class="bg-red-1 text-negative"
      rounded
    >
      {{ t("calculator.unknownPlatform", { platform }) }}
    </q-banner>
  </ToolLayout>
</template>

<script setup>
import { computed, onMounted, ref } from "vue"
import { copyToClipboard, useMeta, useQuasar } from "quasar"
import { useRoute, useRouter } from "vue-router"
import CalculatorForm from "src/components/CalculatorForm.vue"
import CalculationResult from "src/components/CalculationResult.vue"
import ExampleCalculation from "src/components/ExampleCalculation.vue"
import FAQSection from "src/components/FAQSection.vue"
import PlatformInfo from "src/components/PlatformInfo.vue"
import ToolLayout from "src/components/ToolLayout.vue"
import { calculators } from "src/data/calculators"
import { useI18nText } from "src/i18n"
import { calculateMetrics, calculatePrice } from "src/utils/calculatorMath"

const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const { locale, t, tm } = useI18nText()

const platform = computed(() => {
  const directPlatform = String(route.params.platform || "")
  if (directPlatform) {
    return directPlatform
  }

  const shortcut = String(route.params.shortcut || "")
  if (!shortcut) {
    return ""
  }

  return calculators.find((item) => item.shortPath === shortcut)?.slug || ""
})

const calculator = computed(() => calculators.find((item) => item.slug === platform.value))

const calculatorName = computed(() => {
  if (!calculator.value) {
    return ""
  }

  return t(`calculators.${calculator.value.key}.name`)
})

const calculatorToolName = computed(() => {
  if (!calculator.value) {
    return ""
  }

  return t(`calculators.${calculator.value.key}.toolName`)
})

const formState = ref(createInitialFormState())
const optionalFields = ref(createInitialOptionalFields())

const submitted = ref(false)

const currencyConfig = computed(() => {
  const isPtBr = locale.value === "pt-BR"
  return {
    locale: isPtBr ? "pt-BR" : "en-US",
    currency: isPtBr ? "BRL" : "USD"
  }
})

const pageTitle = computed(() => calculatorToolName.value || t("calculator.fallbackTitle"))

const pageDescription = computed(() => {
  if (!calculator.value) {
    return ""
  }

  return t("calculator.pageDescription", { platform: calculatorName.value })
})

const marketplaceSummary = computed(() => {
  if (!calculator.value) {
    return ""
  }

  const value = tm(`calculators.${calculator.value.key}.marketplaceInfo.description`)
  return typeof value === "string" ? value : ""
})

const platformHighlights = computed(() => {
  if (!calculator.value) {
    return tm("calculator.fallbackHighlights") || []
  }

  const localized = tm(`calculators.${calculator.value.key}.marketplaceInfo.highlights`)
  if (Array.isArray(localized) && localized.length) {
    return localized
  }

  return tm("calculator.fallbackHighlights") || []
})

const marketplaceNotice = computed(() => {
  if (!calculator.value) {
    return ""
  }

  const value = tm(`calculators.${calculator.value.key}.marketplaceInfo.notice`)
  return typeof value === "string" ? value : ""
})

const sanitizedInputs = computed(() => ({
  productCost: normalizeNumber(formState.value.productCost),
  shipping: optionalFields.value.shipping ? normalizeNumber(formState.value.shipping) : 0,
  desiredProfit: normalizeNumber(formState.value.desiredProfit),
  feePercent: normalizeNumber(formState.value.feePercent),
  paymentFeePercent: optionalFields.value.paymentFee ? normalizeNumber(formState.value.paymentFeePercent) : 0,
  adsFeePercent: optionalFields.value.adsFee ? normalizeNumber(formState.value.adsFeePercent) : 0
}))

const metrics = computed(() =>
  calculateMetrics({
    cost: sanitizedInputs.value.productCost,
    shipping: sanitizedInputs.value.shipping,
    desiredProfit: sanitizedInputs.value.desiredProfit,
    feePercent: sanitizedInputs.value.feePercent,
    paymentFeePercent: sanitizedInputs.value.paymentFeePercent,
    adsFeePercent: sanitizedInputs.value.adsFeePercent
  })
)

const recommendedPrice = computed(() => metrics.value.recommendedPrice)
const marketplaceFeeValue = computed(() => metrics.value.marketplaceFeeValue)
const paymentFeeValue = computed(() => metrics.value.paymentFeeValue)
const adsFeeValue = computed(() => metrics.value.adsFeeValue)
const totalFeesValue = computed(() => marketplaceFeeValue.value + paymentFeeValue.value + adsFeeValue.value)
const realizedProfit = computed(() => metrics.value.realizedProfit)
const profitMargin = computed(() => metrics.value.profitMargin)
const showPaymentFeeResult = computed(
  () => optionalFields.value.paymentFee || sanitizedInputs.value.paymentFeePercent > 0
)
const showAdsFeeResult = computed(
  () => optionalFields.value.adsFee || sanitizedInputs.value.adsFeePercent > 0
)

const resultRows = computed(() => {
  if (!submitted.value || recommendedPrice.value <= 0) {
    return []
  }

  const feeRows = [
    { label: t("calculator.result.marketplace"), value: formatCurrency(marketplaceFeeValue.value), tone: "neutral" },
    ...(showPaymentFeeResult.value
      ? [{ label: t("calculator.result.payment"), value: formatCurrency(paymentFeeValue.value), tone: "neutral" }]
      : []),
    ...(showAdsFeeResult.value
      ? [{ label: t("calculator.result.ads"), value: formatCurrency(adsFeeValue.value), tone: "neutral" }]
      : []),
    { key: "fees-total-divider", kind: "divider" },
    {
      label: t("calculator.result.totalFees"),
      value: formatCurrency(totalFeesValue.value),
      tone: "danger"
    }
  ]

  return [
    { key: "fees-heading", kind: "heading", label: t("calculator.result.fees") },
    ...feeRows,
    { key: "summary-divider", kind: "divider" },
    {
      label: t("calculator.result.recommendedPrice"),
      value: formatCurrency(recommendedPrice.value),
      tone: getToneFromSign(realizedProfit.value),
      featured: true
    },
    {
      label: t("calculator.result.profitMargin"),
      value: formatPercent(profitMargin.value),
      tone: getToneFromSign(profitMargin.value)
    }
  ]
})

const canShareResult = computed(() => submitted.value && recommendedPrice.value > 0)

const shareQuery = computed(() => ({
  cost: String(sanitizedInputs.value.productCost),
  profit: String(sanitizedInputs.value.desiredProfit),
  fee: String(sanitizedInputs.value.feePercent),
  ...(sanitizedInputs.value.shipping > 0
    ? { ship: String(sanitizedInputs.value.shipping) }
    : {}),
  ...(sanitizedInputs.value.paymentFeePercent > 0
    ? { pfee: String(sanitizedInputs.value.paymentFeePercent) }
    : {}),
  ...(sanitizedInputs.value.adsFeePercent > 0
    ? { afee: String(sanitizedInputs.value.adsFeePercent) }
    : {})
}))

const shareHref = computed(() =>
  router.resolve({
    path: calculator.value?.shortPath ? `/${calculator.value.shortPath}` : `/calculators/${platform.value}`,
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

  const feePercentValue = Number(sanitizedInputs.value.feePercent || 0)
  const paymentFeePercentValue = Number(sanitizedInputs.value.paymentFeePercent || 0)
  const adsFeePercentValue = Number(sanitizedInputs.value.adsFeePercent || 0)
  const feePercent =
    Number.isInteger(feePercentValue) ? `${feePercentValue}%` : `${feePercentValue.toFixed(2)}%`
  const paymentFeePercent = Number.isInteger(paymentFeePercentValue)
    ? `${paymentFeePercentValue}%`
    : `${paymentFeePercentValue.toFixed(2)}%`
  const adsFeePercent = Number.isInteger(adsFeePercentValue)
    ? `${adsFeePercentValue}%`
    : `${adsFeePercentValue.toFixed(2)}%`

  return [
    t("calculator.shareSummary.title", { platform: calculatorName.value || t("calculator.fallbackTitle") }),
    "",
    t("calculator.shareSummary.sellPrice", { value: formatCurrency(recommendedPrice.value) }),
    t("calculator.shareSummary.profit", { value: formatCurrency(realizedProfit.value) }),
    t("calculator.shareSummary.margin", { value: formatPercent(profitMargin.value) }),
    t("calculator.shareSummary.shipping", { value: formatCurrency(sanitizedInputs.value.shipping) }),
    t("calculator.shareSummary.marketplaceFee", { value: feePercent }),
    ...(showPaymentFeeResult.value ? [t("calculator.shareSummary.paymentFee", { value: paymentFeePercent })] : []),
    ...(showAdsFeeResult.value ? [t("calculator.shareSummary.adsFee", { value: adsFeePercent })] : []),
    "",
    t("calculator.shareSummary.link", { value: shareLink.value })
  ].join("\n")
})

const exampleScenario = computed(() => t("calculator.example.scenario"))

const exampleInputs = computed(() => tm("calculator.example.inputs") || [])

const exampleSellPrice = calculatePrice(20, 6, 10, 16)
const exampleProfit = 10
const exampleProfitMargin = (exampleProfit / exampleSellPrice) * 100

const exampleResult = computed(
  () =>
    `${t("calculator.result.recommendedPrice")}: ${formatCurrency(exampleSellPrice)} | ${t("calculator.result.profitMargin")}: ${formatPercent(exampleProfitMargin)}`
)

const faqItems = computed(() => [
  {
    question: t("calculator.faq.whatIsFee", {
      platform: calculatorName.value || t("calculator.fallbackTitle")
    }),
    answer: marketplaceSummary.value || t("calculator.faq.defaultFeeAnswer")
  },
  {
    question: t("calculator.faq.marginQuestion"),
    answer: t("calculator.faq.marginAnswer")
  },
  {
    question: t("calculator.faq.sellPriceQuestion"),
    answer: t("calculator.faq.sellPriceAnswer")
  }
])

const faqSchemaJson = computed(() =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.value.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  })
)

useMeta(() => ({
  title: calculator.value ? `${pageTitle.value} | PriceZ` : t("calculator.meta.fallbackTitle"),
  meta: {
    description: {
      name: "description",
      content: pageDescription.value || t("calculator.meta.fallbackDescription")
    }
  },
  script: {
    faqSchema: {
      id: "calculator-faq-schema",
      type: "application/ld+json",
      innerHTML: faqSchemaJson.value
    }
  }
}))

onMounted(() => {
  applySharedQueryState()
})

function handleSubmit () {
  submitted.value = true
}

function formatCurrency (value) {
  const number = Number(value || 0)
  const { locale: localeCode, currency } = currencyConfig.value

  const formattedNumber = number.toLocaleString(localeCode, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
  const symbol = currency === "BRL" ? "R$" : "$"

  return `${symbol} ${formattedNumber}`
}

function formatPercent (value) {
  const number = Number(value || 0)
  return `${number.toFixed(2)}%`
}

function normalizeNumber (value) {
  const parsed = Number(value)
  if (Number.isNaN(parsed) || parsed < 0) {
    return 0
  }

  return parsed
}

function getToneFromSign (value) {
  if (value > 0) {
    return "profit"
  }

  if (value < 0) {
    return "danger"
  }

  return "neutral"
}

function createInitialFormState () {
  return {
    productCost: null,
    shipping: null,
    desiredProfit: null,
    feePercent: null,
    paymentFeePercent: null,
    adsFeePercent: null
  }
}

function createInitialOptionalFields () {
  return {
    shipping: false,
    paymentFee: false,
    adsFee: false
  }
}

async function copyShareLink () {
  try {
    await copyToClipboard(shareLink.value)
    $q.notify({
      type: "positive",
      message: t("calculator.notify.shareCopied")
    })
  } catch {
    $q.notify({
      type: "negative",
      message: t("calculator.notify.shareFailed")
    })
  }
}

async function copyResultSummary () {
  try {
    await copyToClipboard(resultSummaryText.value)
    $q.notify({
      type: "positive",
      message: t("calculator.notify.resultCopied")
    })
  } catch {
    $q.notify({
      type: "negative",
      message: t("calculator.notify.resultFailed")
    })
  }
}

function applySharedQueryState () {
  const cost = parseQueryNumber(route.query.cost)
  const shipping = parseQueryNumber(route.query.ship ?? route.query.shipping)
  const desiredProfit = parseQueryNumber(route.query.profit)
  const feePercent = parseQueryNumber(route.query.fee)
  const paymentFeePercent = parseQueryNumber(route.query.pfee ?? route.query.paymentFee)
  const adsFeePercent = parseQueryNumber(route.query.afee ?? route.query.adsFee)

  const coreValuesProvided = [cost, desiredProfit].every((value) => value !== null)
  if (!coreValuesProvided) {
    return
  }

  const normalizedFee = feePercent ?? 0
  const normalizedShipping = shipping ?? 0
  const normalizedPaymentFee = paymentFeePercent ?? 0
  const normalizedAdsFee = adsFeePercent ?? 0

  optionalFields.value = {
    shipping:
      normalizedShipping > 0 ||
      Object.prototype.hasOwnProperty.call(route.query, "ship") ||
      Object.prototype.hasOwnProperty.call(route.query, "shipping"),
    paymentFee:
      normalizedPaymentFee > 0 ||
      Object.prototype.hasOwnProperty.call(route.query, "pfee") ||
      Object.prototype.hasOwnProperty.call(route.query, "paymentFee"),
    adsFee:
      normalizedAdsFee > 0 ||
      Object.prototype.hasOwnProperty.call(route.query, "afee") ||
      Object.prototype.hasOwnProperty.call(route.query, "adsFee")
  }

  formState.value = {
    productCost: cost,
    shipping: normalizedShipping,
    desiredProfit,
    feePercent: normalizedFee,
    paymentFeePercent: normalizedPaymentFee,
    adsFeePercent: normalizedAdsFee
  }

  submitted.value = normalizedFee + normalizedPaymentFee + normalizedAdsFee < 100
}

function parseQueryNumber (value) {
  const parsed = Number(value)
  if (Number.isNaN(parsed) || parsed < 0) {
    return null
  }

  return parsed
}
</script>
