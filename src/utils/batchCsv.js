import { calculateMetrics } from "src/utils/calculatorMath"

export const REQUIRED_BATCH_HEADERS = [
  "product_cost",
  "shipping",
  "desired_profit",
  "marketplace_fee_percent",
  "payment_fee_percent",
  "ads_fee_percent"
]

export function analyzeBatchCsv (content, options = {}) {
  const maxErrors = Number(options.maxErrors ?? 50)
  const previewLimit = Number(options.previewLimit ?? 10)
  const rows = parseCsvRecords(content || "")

  if (!rows.length) {
    return {
      isValid: false,
      headers: [],
      previewRows: [],
      rows: [],
      rowCount: 0,
      missingHeaders: [],
      errors: [{ code: "empty_file" }]
    }
  }

  const headers = rows[0].map((header) => String(header || "").trim())
  const normalizedHeaders = headers.map((header) => normalizeHeader(header))
  const dataRows = rows.slice(1).filter((row) => row.some((cell) => String(cell || "").trim() !== ""))
  const rowObjects = dataRows.map((cells) => rowToObject(headers, cells))
  const missingHeaders = REQUIRED_BATCH_HEADERS.filter((requiredHeader) => !normalizedHeaders.includes(requiredHeader))
  const errors = missingHeaders.map((header) => ({ code: "missing_header", field: header }))

  if (!missingHeaders.length) {
    rowObjects.forEach((rowObject, rowIndex) => {
      const rowNumber = rowIndex + 2
      validateRowValues(rowObject, rowNumber, errors, maxErrors)
    })
  }

  return {
    isValid: errors.length === 0,
    headers,
    previewRows: rowObjects.slice(0, previewLimit),
    rows: rowObjects,
    rowCount: rowObjects.length,
    missingHeaders,
    errors
  }
}

export function processBatchCsv (content) {
  const analysis = analyzeBatchCsv(content)
  return processBatchRows(analysis.rows)
}

export function processBatchRows (rows) {
  return (rows || []).map((rowObject) => {
    const inputs = parseBatchInputs(rowObject)
    const batchMetrics = calculateMetrics({
      cost: inputs.productCost,
      shipping: inputs.shipping,
      desiredProfit: inputs.desiredProfit,
      feePercent: inputs.marketplaceFeePercent,
      paymentFeePercent: inputs.paymentFeePercent,
      adsFeePercent: inputs.adsFeePercent
    })
    const totalFees =
      batchMetrics.marketplaceFeeValue + batchMetrics.paymentFeeValue + batchMetrics.adsFeeValue

    return {
      ...rowObject,
      recommended_price: toFixedNumber(batchMetrics.recommendedPrice),
      profit_margin_percent: toFixedNumber(batchMetrics.profitMargin),
      expected_profit_value: toFixedNumber(batchMetrics.realizedProfit),
      marketplace_fee_value: toFixedNumber(batchMetrics.marketplaceFeeValue),
      payment_fee_value: toFixedNumber(batchMetrics.paymentFeeValue),
      ads_fee_value: toFixedNumber(batchMetrics.adsFeeValue),
      total_fees_value: toFixedNumber(totalFees)
    }
  })
}

export function stringifyCsv (rows) {
  if (!rows.length) {
    return ""
  }

  const headers = Array.from(
    rows.reduce((set, row) => {
      Object.keys(row).forEach((key) => set.add(key))
      return set
    }, new Set())
  )

  const lines = [headers.map(escapeCsvValue).join(",")]
  rows.forEach((row) => {
    const values = headers.map((header) => escapeCsvValue(row[header] ?? ""))
    lines.push(values.join(","))
  })

  return lines.join("\n")
}

function parseBatchInputs (row) {
  const valueOf = (key) => getRowValue(row, key)

  return {
    productCost: parseBatchNumber(valueOf("product_cost")),
    shipping: parseBatchNumber(valueOf("shipping")),
    desiredProfit: parseBatchNumber(valueOf("desired_profit")),
    marketplaceFeePercent: parseBatchNumber(valueOf("marketplace_fee_percent") ?? valueOf("fee_percent") ?? valueOf("fee")),
    paymentFeePercent: parseBatchNumber(valueOf("payment_fee_percent")),
    adsFeePercent: parseBatchNumber(valueOf("ads_fee_percent"))
  }
}

function getRowValue (row, key) {
  const target = String(key).trim().toLowerCase()
  const match = Object.keys(row).find((currentKey) => String(currentKey).trim().toLowerCase() === target)
  if (!match) {
    return undefined
  }

  return row[match]
}

function parseBatchNumber (value) {
  const normalized = parseStrictNumber(value)
  if (Number.isNaN(normalized) || normalized < 0) {
    return 0
  }

  return normalized
}

function toFixedNumber (value) {
  return Number(value || 0).toFixed(2)
}

function rowToObject (headers, cells) {
  const rowObject = {}
  headers.forEach((header, index) => {
    rowObject[header || `column_${index + 1}`] = cells[index] ?? ""
  })
  return rowObject
}

function normalizeHeader (header) {
  return String(header || "").trim().toLowerCase()
}

function validateRowValues (rowObject, rowNumber, errors, maxErrors) {
  for (let i = 0; i < REQUIRED_BATCH_HEADERS.length; i += 1) {
    if (errors.length >= maxErrors) {
      return
    }

    const field = REQUIRED_BATCH_HEADERS[i]
    const value = getRowValue(rowObject, field)
    const raw = String(value ?? "").trim()

    if (!raw) {
      errors.push({ code: "required", row: rowNumber, field })
      continue
    }

    const numeric = parseStrictNumber(raw)
    if (Number.isNaN(numeric)) {
      errors.push({ code: "invalid_number", row: rowNumber, field })
      continue
    }

    if (numeric < 0) {
      errors.push({ code: "negative", row: rowNumber, field })
      continue
    }

    if (field.endsWith("_fee_percent") && numeric > 100) {
      errors.push({ code: "percent_range", row: rowNumber, field })
    }
  }
}

function parseStrictNumber (value) {
  return Number(String(value ?? "").replace(",", "."))
}

function parseCsvRecords (text) {
  const normalized = String(text || "").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n")
  if (!normalized.trim()) {
    return []
  }

  const delimiter = detectCsvDelimiter(normalized)
  const records = []
  let row = []
  let field = ""
  let inQuotes = false

  for (let i = 0; i < normalized.length; i += 1) {
    const char = normalized[i]
    const next = normalized[i + 1]

    if (inQuotes) {
      if (char === "\"" && next === "\"") {
        field += "\""
        i += 1
      } else if (char === "\"") {
        inQuotes = false
      } else {
        field += char
      }
      continue
    }

    if (char === "\"") {
      inQuotes = true
      continue
    }

    if (char === delimiter) {
      row.push(field)
      field = ""
      continue
    }

    if (char === "\n") {
      row.push(field)
      records.push(row)
      row = []
      field = ""
      continue
    }

    field += char
  }

  row.push(field)
  records.push(row)
  return records
}

function detectCsvDelimiter (text) {
  const firstLine = String(text || "").split("\n").find((line) => line.trim().length > 0) || ""
  const commaCount = (firstLine.match(/,/g) || []).length
  const semicolonCount = (firstLine.match(/;/g) || []).length
  const tabCount = (firstLine.match(/\t/g) || []).length

  if (semicolonCount > commaCount && semicolonCount >= tabCount) {
    return ";"
  }
  if (tabCount > commaCount && tabCount > semicolonCount) {
    return "\t"
  }

  return ","
}

function escapeCsvValue (value) {
  const raw = String(value ?? "")
  if (!/[",\n]/.test(raw)) {
    return raw
  }

  return `"${raw.replace(/"/g, "\"\"")}"`
}
