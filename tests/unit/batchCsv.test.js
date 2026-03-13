import * as XLSX from "xlsx"
import {
  analyzeBatchCsv,
  analyzeBatchFile,
  createBatchResultFile,
  getBatchFileFormat,
  processBatchRows
} from "src/utils/batchCsv"

const batchHeaders = [
  "product_cost",
  "shipping",
  "desired_profit",
  "marketplace_fee_percent",
  "payment_fee_percent",
  "ads_fee_percent"
]

function createSpreadsheetFile (bookType, fileName) {
  const worksheet = XLSX.utils.aoa_to_sheet([
    batchHeaders,
    [20, 6, 10, 16, 0, 0]
  ])
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1")
  const output = XLSX.write(workbook, { bookType, type: "array" })

  return new File([output], fileName, { type: "application/octet-stream" })
}

describe("batchCsv", () => {
  it("parses CSV batch content", () => {
    const analysis = analyzeBatchCsv(
      "product_cost,shipping,desired_profit,marketplace_fee_percent,payment_fee_percent,ads_fee_percent\n20,6,10,16,0,0"
    )

    expect(analysis.isValid).toBe(true)
    expect(analysis.rows).toHaveLength(1)
    expect(analysis.rows[0].product_cost).toBe("20")
  })

  it("detects supported batch file formats", () => {
    expect(getBatchFileFormat("items.csv")).toBe("csv")
    expect(getBatchFileFormat("items.xlsx")).toBe("xlsx")
    expect(getBatchFileFormat("items.xls")).toBe("xls")
    expect(getBatchFileFormat("items.ods")).toBe("ods")
    expect(getBatchFileFormat("items.odt")).toBe(null)
  })

  it("parses XLSX batch files", async () => {
    const analysis = await analyzeBatchFile(createSpreadsheetFile("xlsx", "items.xlsx"))

    expect(analysis.format).toBe("xlsx")
    expect(analysis.isValid).toBe(true)
    expect(analysis.rows).toHaveLength(1)
    expect(analysis.rows[0].product_cost).toBe("20")
  })

  it("parses ODS batch files", async () => {
    const analysis = await analyzeBatchFile(createSpreadsheetFile("ods", "items.ods"))

    expect(analysis.format).toBe("ods")
    expect(analysis.isValid).toBe(true)
    expect(analysis.rows).toHaveLength(1)
    expect(analysis.rows[0].shipping).toBe("6")
  })

  it("creates XLSX result files from processed rows", async () => {
    const rows = processBatchRows([
      {
        product_cost: "20",
        shipping: "6",
        desired_profit: "10",
        marketplace_fee_percent: "16",
        payment_fee_percent: "0",
        ads_fee_percent: "0"
      }
    ])

    const { blob, extension } = createBatchResultFile(rows, "xlsx")
    const workbook = XLSX.read(await blob.arrayBuffer(), { type: "array" })
    const resultRows = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]], {
      header: 1,
      raw: false,
      defval: ""
    })

    expect(extension).toBe("xlsx")
    expect(resultRows[0]).toContain("recommended_price")
    expect(resultRows[1]).toContain("42.86")
  })
})
