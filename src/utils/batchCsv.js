import * as XLSX from "xlsx"
import { calculateMetrics } from "src/utils/calculatorMath"

export const REQUIRED_BATCH_HEADERS = [
  "product_cost",
  "shipping",
  "desired_profit",
  "marketplace_fee_percent",
  "payment_fee_percent",
  "ads_fee_percent"
]

export const SUPPORTED_BATCH_FILE_ACCEPT = ".csv,.xlsx,.xls,.ods"

const BATCH_HEADER_ALIASES = {
  product_cost: ["cost", "product cost", "unit cost", "cost price", "custo", "custo produto", "custo do produto"],
  shipping: ["freight", "shipping cost", "shipping value", "frete", "valor frete"],
  desired_profit: ["profit", "target profit", "profit target", "lucro", "lucro desejado"],
  marketplace_fee_percent: ["marketplace fee", "marketplace_fee", "commission", "comissao", "comissão", "fee percent"],
  payment_fee_percent: ["payment fee", "payment_fee", "processing fee", "transaction fee", "taxa pagamento"],
  ads_fee_percent: ["ads fee", "ad fee", "advertising fee", "ads percent", "taxa anuncios", "taxa anúncios"]
}

const BATCH_FORMATS = {
  csv: {
    extension: "csv",
    mimeType: "text/csv;charset=utf-8;"
  },
  xlsx: {
    extension: "xlsx",
    mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  },
  xls: {
    extension: "xls",
    mimeType: "application/vnd.ms-excel"
  },
  ods: {
    extension: "ods",
    mimeType: "application/vnd.oasis.opendocument.spreadsheet"
  }
}

export function analyzeBatchCsv (content, options = {}) {
  return createBatchAnalysisResult(parseCsvRecords(content || ""), [], options, "csv")
}

export function processBatchCsv (content) {
  const analysis = analyzeBatchCsv(content)
  return processBatchRows(analysis.rows)
}

export async function analyzeBatchFile (file, options = {}) {
  const format = getBatchFileFormat(file?.name)
  if (!format) {
    return createBatchAnalysisResult([], [{ code: "unsupported_file" }], options, null, {})
  }

  const records = await readBatchRecords(file, format)
  return createBatchAnalysisResult(records, [], options, format, {})
}

export function analyzeBatchRows (sourceRows, sourceHeaders, options = {}) {
  const maxErrors = Number(options.maxErrors ?? 50)
  const previewLimit = Number(options.previewLimit ?? 10)
  const initialErrors = [...(options.initialErrors || [])]
  const appliedMappings = normalizeHeaderMappings(options.headerMappings || {}, sourceHeaders)
  const duplicateMappingSources = findDuplicateMappingSources(appliedMappings)
  const errors = [
    ...initialErrors,
    ...duplicateMappingSources.map((source) => ({ code: "duplicate_mapping", field: source }))
  ]

  const resolvedRows = (sourceRows || []).map((rowObject) => applyHeaderMappings(rowObject, appliedMappings))
  const headers = buildResolvedHeaders(sourceHeaders, appliedMappings)
  const normalizedHeaders = headers.map((header) => normalizeHeader(header))
  const missingHeaders = REQUIRED_BATCH_HEADERS.filter((requiredHeader) => !normalizedHeaders.includes(requiredHeader))

  missingHeaders.forEach((header) => {
    errors.push({ code: "missing_header", field: header })
  })

  if (!missingHeaders.length && !duplicateMappingSources.length) {
    resolvedRows.forEach((rowObject, rowIndex) => {
      const rowNumber = rowIndex + 2
      validateRowValues(rowObject, rowNumber, errors, maxErrors)
    })
  }

  return {
    isValid: errors.length === 0,
    headers,
    sourceHeaders: sourceHeaders || [],
    previewRows: resolvedRows.slice(0, previewLimit),
    rows: resolvedRows,
    rowCount: resolvedRows.length,
    missingHeaders,
    errors,
    appliedMappings
  }
}

export function suggestBatchHeaderMappings (headers) {
  const availableHeaders = Array.isArray(headers) ? headers : []
  const normalizedHeaders = new Map(
    availableHeaders.map((header) => [normalizeLooseHeader(header), String(header || "").trim()])
  )
  const mappings = {}

  REQUIRED_BATCH_HEADERS.forEach((requiredHeader) => {
    const alreadyPresent = availableHeaders.some((header) => normalizeHeader(header) === requiredHeader)
    if (alreadyPresent) {
      return
    }

    const candidates = [requiredHeader, ...(BATCH_HEADER_ALIASES[requiredHeader] || [])]
    const match = candidates
      .map((candidate) => normalizedHeaders.get(normalizeLooseHeader(candidate)))
      .find(Boolean)

    if (match) {
      mappings[requiredHeader] = match
    }
  })

  return mappings
}

export function buildBatchErrorReportRows (errors, sourceRows = []) {
  return (errors || []).map((error) => {
    const rowNumber = Number(error?.row)
    const sourceRow = Number.isFinite(rowNumber) && rowNumber >= 2 ? sourceRows[rowNumber - 2] || {} : {}

    return {
      validation_row: Number.isFinite(rowNumber) ? rowNumber : "",
      validation_field: error?.field ?? "",
      validation_code: error?.code ?? "unknown",
      ...sourceRow
    }
  })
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

export function createBatchResultFile (rows, format = "csv") {
  const normalizedFormat = getBatchFileFormat(`result.${format}`) || "csv"
  const config = BATCH_FORMATS[normalizedFormat]

  if (normalizedFormat === "csv") {
    const csvOutput = stringifyCsv(rows)
    return {
      blob: new Blob([csvOutput], { type: config.mimeType }),
      extension: config.extension
    }
  }

  const workbook = createWorkbookFromRows(rows)
  const output = XLSX.write(workbook, { bookType: normalizedFormat, type: "array" })

  return {
    blob: new Blob([output], { type: config.mimeType }),
    extension: config.extension
  }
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

export function getBatchFileFormat (fileName) {
  const normalized = String(fileName || "").trim().toLowerCase()
  const extension = normalized.includes(".") ? normalized.slice(normalized.lastIndexOf(".") + 1) : ""
  return extension in BATCH_FORMATS ? extension : null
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

async function readBatchRecords (file, format) {
  if (format === "csv") {
    return parseCsvRecords(await file.text())
  }

  const buffer = await file.arrayBuffer()
  const workbook = XLSX.read(buffer, { type: "array" })
  const sheetName = workbook.SheetNames[0]
  if (!sheetName) {
    return []
  }

  return XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], {
    header: 1,
    raw: false,
    defval: "",
    blankrows: false
  })
}

function createBatchAnalysisResult (records, initialErrors, options, format, headerMappings) {
  const rows = normalizeRecords(records)

  if (!rows.length) {
    return {
      isValid: false,
      format,
      headers: [],
      previewRows: [],
      rows: [],
      rowCount: 0,
      missingHeaders: [],
      errors: initialErrors.length ? initialErrors : [{ code: "empty_file" }],
      appliedMappings: {}
    }
  }

  const sourceHeaders = rows[0].map((header) => String(header || "").trim())
  const dataRows = rows.slice(1).filter((row) => row.some((cell) => String(cell || "").trim() !== ""))
  const rowObjects = dataRows.map((cells) => rowToObject(sourceHeaders, cells))
  const analysis = analyzeBatchRows(rowObjects, sourceHeaders, {
    ...options,
    initialErrors,
    headerMappings
  })

  return {
    ...analysis,
    format
  }
}

function normalizeRecords (records) {
  return (records || []).map((row) => (Array.isArray(row) ? row : []))
}

function createWorkbookFromRows (rows) {
  const worksheet = XLSX.utils.json_to_sheet(rows || [])
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, "Results")
  return workbook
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

function normalizeLooseHeader (header) {
  return normalizeHeader(header).replace(/[^a-z0-9]+/g, "")
}

function normalizeHeaderMappings (headerMappings, sourceHeaders) {
  const sourceHeaderSet = new Set((sourceHeaders || []).map((header) => String(header || "").trim()))
  return Object.entries(headerMappings || {}).reduce((result, [target, source]) => {
    const normalizedTarget = normalizeHeader(target)
    const normalizedSource = String(source || "").trim()
    if (!normalizedTarget || !normalizedSource || !sourceHeaderSet.has(normalizedSource)) {
      return result
    }

    result[normalizedTarget] = normalizedSource
    return result
  }, {})
}

function findDuplicateMappingSources (headerMappings) {
  const counts = Object.values(headerMappings || {}).reduce((result, source) => {
    result[source] = (result[source] || 0) + 1
    return result
  }, {})

  return Object.entries(counts)
    .filter(([, count]) => count > 1)
    .map(([source]) => source)
}

function applyHeaderMappings (rowObject, headerMappings) {
  const nextRow = { ...rowObject }

  Object.entries(headerMappings || {}).forEach(([target, source]) => {
    const mappedValue = getRowValue(rowObject, source)
    if (mappedValue !== undefined && !(target in nextRow)) {
      nextRow[target] = mappedValue
    }
  })

  return nextRow
}

function buildResolvedHeaders (sourceHeaders, headerMappings) {
  return Array.from(
    new Set([
      ...REQUIRED_BATCH_HEADERS.filter((field) => field in (headerMappings || {})),
      ...(sourceHeaders || [])
    ])
  )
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
  const stringValue = String(value ?? "")
  if (/[",\n]/.test(stringValue)) {
    return `"${stringValue.replace(/"/g, "\"\"")}"`
  }

  return stringValue
}
