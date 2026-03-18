import { computed, ref } from "vue"
import { copyToClipboard } from "quasar"
import { calculatePriceForTargetMargin, calculateTargetMarginMetrics } from "src/utils/calculatorMath"
import { buildLocalizedPath } from "src/utils/localeRouting"

export function useTargetMarginCalculator ({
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
    targetMargin: normalizeNumber(formState.value.targetMargin),
    feePercent: normalizeNumber(formState.value.feePercent),
    paymentFeePercent: optionalFields.value.paymentFee ? normalizeNumber(formState.value.paymentFeePercent) : 0,
    adsFeePercent: optionalFields.value.adsFee ? normalizeNumber(formState.value.adsFeePercent) : 0
  }))

  const metrics = computed(() =>
    calculateTargetMarginMetrics({
      cost: sanitizedInputs.value.productCost,
      shipping: sanitizedInputs.value.shipping,
      targetMarginPercent: sanitizedInputs.value.targetMargin,
      feePercent: sanitizedInputs.value.feePercent,
      paymentFeePercent: sanitizedInputs.value.paymentFeePercent,
      adsFeePercent: sanitizedInputs.value.adsFeePercent
    })
  )

  const requiredPrice = computed(() => metrics.value.requiredPrice)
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
    if (!submitted.value || requiredPrice.value <= 0) {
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
        label: t("calculator.result.requiredPrice"),
        value: formatCurrency(requiredPrice.value),
        tone: "profit",
        featured: true
      },
      {
        label: t("calculator.result.expectedProfit"),
        value: formatCurrency(realizedProfit.value),
        tone: getToneFromSign(realizedProfit.value)
      },
      {
        label: t("calculator.result.targetMargin"),
        value: formatPercent(profitMargin.value),
        tone: getToneFromSign(profitMargin.value)
      }
    ]
  })

  const canShareResult = computed(() => submitted.value && requiredPrice.value > 0)

  const shareQuery = computed(() => ({
    mode: "target-margin",
    cost: String(sanitizedInputs.value.productCost),
    margin: String(sanitizedInputs.value.targetMargin),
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
      t("calculator.targetMargin.shareSummary.title", { platform: calculatorName.value || t("calculator.fallbackTitle") }),
      "",
      t("calculator.targetMargin.shareSummary.requiredPrice", { value: formatCurrency(requiredPrice.value) }),
      t("calculator.targetMargin.shareSummary.targetMargin", { value: formatPercent(sanitizedInputs.value.targetMargin) }),
      t("calculator.targetMargin.shareSummary.profit", { value: formatCurrency(realizedProfit.value) }),
      t("calculator.targetMargin.shareSummary.shipping", { value: formatCurrency(sanitizedInputs.value.shipping) }),
      t("calculator.targetMargin.shareSummary.marketplaceFee", { value: feePercent }),
      ...(showPaymentFeeResult.value
        ? [t("calculator.targetMargin.shareSummary.paymentFee", { value: paymentFeePercent })]
        : []),
      ...(showAdsFeeResult.value
        ? [t("calculator.targetMargin.shareSummary.adsFee", { value: adsFeePercent })]
        : []),
      "",
      t("calculator.targetMargin.shareSummary.link", { value: shareLink.value })
    ].join("\n")
  })

  const exampleScenario = computed(() => t("calculator.targetMargin.example.scenario"))
  const exampleInputs = computed(() => tm("calculator.targetMargin.example.inputs") || [])

  const exampleRequiredPrice = calculatePriceForTargetMargin(20, 6, 20, 16)
  const exampleTargetProfit = exampleRequiredPrice * 0.2
  const exampleResult = computed(
    () =>
      `${t("calculator.result.requiredPrice")}: ${formatCurrency(exampleRequiredPrice)} | ${t("calculator.result.targetMargin")}: ${formatPercent(20)} | ${t("calculator.result.expectedProfit")}: ${formatCurrency(exampleTargetProfit)}`
  )

  function handleSubmit () {
    const validationError = getTargetMarginValidationError()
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
    if (String(route.query.mode || "").toLowerCase() !== "target-margin") {
      return
    }

    const cost = parseQueryNumber(route.query.cost)
    const shipping = parseQueryNumber(route.query.ship ?? route.query.shipping)
    const targetMargin = parseQueryNumber(route.query.margin)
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

    if ([cost, shipping, targetMargin, feePercent, paymentFeePercent, adsFeePercent].every((value) => value === null)) {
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
      targetMargin: targetMargin ?? formState.value.targetMargin,
      feePercent: normalizedFee,
      paymentFeePercent: normalizedPaymentFee,
      adsFeePercent: normalizedAdsFee
    }

    submitted.value =
      [formState.value.productCost, formState.value.targetMargin, formState.value.feePercent]
        .every((value) => value !== null) &&
      normalizeNumber(formState.value.targetMargin) + normalizedFee + normalizedPaymentFee + normalizedAdsFee < 100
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

  function resetTargetMarginCalculatorState () {
    formState.value = createInitialFormState()
    optionalFields.value = createInitialOptionalFields()
    submitted.value = false
  }

  function getTargetMarginValidationError () {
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
        value: formState.value.targetMargin,
        label: t("calculator.targetMargin.targetMargin")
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

    const totalSharePercent =
      normalizeNumber(formState.value.targetMargin) +
      normalizeNumber(formState.value.feePercent) +
      (optionalFields.value.paymentFee ? normalizeNumber(formState.value.paymentFeePercent) : 0) +
      (optionalFields.value.adsFee ? normalizeNumber(formState.value.adsFeePercent) : 0)

    if (totalSharePercent >= 100) {
      return t("calculator.notify.targetMarginTooHigh")
    }

    return ""
  }

  return {
    formState,
    optionalFields,
    resultRows,
    canShareResult,
    handleSubmit,
    copyShareLink,
    copyResultSummary,
    applySharedQueryState,
    resetTargetMarginCalculatorState,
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
    targetMargin: null,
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
