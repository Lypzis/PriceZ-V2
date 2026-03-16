import { computed, ref } from "vue"
import { copyToClipboard } from "quasar"
import { calculateMetrics, calculatePrice } from "src/utils/calculatorMath"
import { buildLocalizedPath } from "src/utils/localeRouting"

export function useSingleCalculator ({
  t,
  tm,
  locale,
  platform,
  calculatorName,
  route,
  router,
  sharePath,
  notify
}) {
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
  const isBreakEvenTarget = computed(
    () => !isBlank(formState.value.desiredProfit) && normalizeNumber(formState.value.desiredProfit) === 0
  )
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
        label: isBreakEvenTarget.value ? t("calculator.result.breakEvenPrice") : t("calculator.result.recommendedPrice"),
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
      path: sharePath?.value || buildLocalizedPath(locale.value, `/calculators/${platform.value}`),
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
      t(
        isBreakEvenTarget.value ? "calculator.shareSummary.breakEvenPrice" : "calculator.shareSummary.sellPrice",
        { value: formatCurrency(recommendedPrice.value) }
      ),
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

  function handleSubmit () {
    const validationError = getSingleValidationError()
    if (validationError) {
      submitted.value = false
      notify({
        type: "negative",
        message: validationError
      })
      return
    }

    submitted.value = true
    notify({
      type: "positive",
      message: t("calculator.notify.done")
    })
  }

  function activateBreakEvenTarget () {
    formState.value.desiredProfit = 0
  }

  async function copyShareLink () {
    try {
      await copyToClipboard(shareLink.value)
      notify({
        type: "positive",
        message: t("calculator.notify.linkCopied")
      })
    } catch {
      notify({
        type: "negative",
        message: t("calculator.notify.shareFailed")
      })
    }
  }

  async function copyResultSummary () {
    try {
      await copyToClipboard(resultSummaryText.value)
      notify({
        type: "positive",
        message: t("calculator.notify.resultCopied")
      })
    } catch {
      notify({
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

    const queryHasShipping =
      Object.prototype.hasOwnProperty.call(route.query, "ship") ||
      Object.prototype.hasOwnProperty.call(route.query, "shipping")
    const queryHasPaymentFee =
      Object.prototype.hasOwnProperty.call(route.query, "pfee") ||
      Object.prototype.hasOwnProperty.call(route.query, "paymentFee")
    const queryHasAdsFee =
      Object.prototype.hasOwnProperty.call(route.query, "afee") ||
      Object.prototype.hasOwnProperty.call(route.query, "adsFee")

    if ([cost, shipping, desiredProfit, feePercent, paymentFeePercent, adsFeePercent].every((value) => value === null)) {
      return
    }

    const normalizedFee = feePercent ?? formState.value.feePercent ?? 0
    const normalizedShipping = shipping ?? formState.value.shipping ?? 0
    const normalizedPaymentFee = paymentFeePercent ?? formState.value.paymentFeePercent ?? 0
    const normalizedAdsFee = adsFeePercent ?? formState.value.adsFeePercent ?? 0

    optionalFields.value = {
      shipping: queryHasShipping ? normalizedShipping > 0 || queryHasShipping : optionalFields.value.shipping,
      paymentFee: queryHasPaymentFee ? normalizedPaymentFee > 0 || queryHasPaymentFee : optionalFields.value.paymentFee,
      adsFee: queryHasAdsFee ? normalizedAdsFee > 0 || queryHasAdsFee : optionalFields.value.adsFee
    }

    formState.value = {
      productCost: cost ?? formState.value.productCost,
      shipping: normalizedShipping,
      desiredProfit: desiredProfit ?? formState.value.desiredProfit,
      feePercent: normalizedFee,
      paymentFeePercent: normalizedPaymentFee,
      adsFeePercent: normalizedAdsFee
    }

    submitted.value =
      [formState.value.productCost, formState.value.desiredProfit, formState.value.feePercent]
        .every((value) => value !== null) &&
      normalizedFee + normalizedPaymentFee + normalizedAdsFee < 100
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

  function resetSingleCalculatorState () {
    formState.value = createInitialFormState()
    optionalFields.value = createInitialOptionalFields()
    submitted.value = false
  }

  function getSingleValidationError () {
    const requiredFields = [
      {
        enabled: true,
        value: formState.value.productCost,
        label: t("calculator.form.productCost")
      },
      {
        enabled: optionalFields.value.shipping,
        value: formState.value.shipping,
        label: t("calculator.form.shipping")
      },
      {
        enabled: true,
        value: formState.value.feePercent,
        label: t("calculator.form.marketplaceFee")
      },
      {
        enabled: optionalFields.value.paymentFee,
        value: formState.value.paymentFeePercent,
        label: t("calculator.form.paymentFee")
      },
      {
        enabled: optionalFields.value.adsFee,
        value: formState.value.adsFeePercent,
        label: t("calculator.form.adsFee")
      },
      {
        enabled: true,
        value: formState.value.desiredProfit,
        label: t("calculator.form.desiredProfit")
      }
    ]

    const missingField = requiredFields.find(({ enabled, value }) => enabled && isBlank(value))
    if (missingField) {
      return t("calculator.notify.requiredField", { field: missingField.label })
    }

    const invalidField = requiredFields.find(({ enabled, value }) => enabled && !isValidNonNegativeNumber(value))
    if (invalidField) {
      return t("calculator.notify.invalidNumberField", { field: invalidField.label })
    }

    const totalFeePercent =
      normalizeNumber(formState.value.feePercent) +
      (optionalFields.value.paymentFee ? normalizeNumber(formState.value.paymentFeePercent) : 0) +
      (optionalFields.value.adsFee ? normalizeNumber(formState.value.adsFeePercent) : 0)

    if (totalFeePercent >= 100) {
      return t("calculator.notify.totalFeeTooHigh")
    }

    return ""
  }

  return {
    formState,
    optionalFields,
    resultRows,
    isBreakEvenTarget,
    canShareResult,
    handleSubmit,
    activateBreakEvenTarget,
    copyShareLink,
    copyResultSummary,
    applySharedQueryState,
    resetSingleCalculatorState,
    exampleScenario,
    exampleInputs,
    exampleResult
  }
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

function parseQueryNumber (value) {
  const parsed = Number(value)
  if (Number.isNaN(parsed) || parsed < 0) {
    return null
  }

  return parsed
}
