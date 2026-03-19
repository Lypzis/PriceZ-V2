import { normalizeBundleItems } from "src/utils/bundlePricing"

export function buildBundlePricingShareQuery ({
  platform,
  presetId,
  items,
  shipping,
  desiredProfit,
  feePercent,
  paymentFeePercent,
  adsFeePercent
}) {
  return {
    platform: String(platform || ""),
    ...(presetId ? { preset: String(presetId) } : {}),
    items: serializeItems(items),
    ship: String(normalizeNumber(shipping)),
    profit: String(normalizeNumber(desiredProfit)),
    fee: String(normalizeNumber(feePercent)),
    ...(normalizeNumber(paymentFeePercent) > 0 ? { pfee: String(normalizeNumber(paymentFeePercent)) } : {}),
    ...(normalizeNumber(adsFeePercent) > 0 ? { afee: String(normalizeNumber(adsFeePercent)) } : {})
  }
}

export function parseBundlePricingShareState (query) {
  return {
    platform: String(query.platform || ""),
    presetId: String(query.preset || "custom"),
    items: deserializeItems(query.items),
    shipping: parseQueryNumber(query.ship ?? query.shipping),
    desiredProfit: parseQueryNumber(query.profit),
    feePercent: parseQueryNumber(query.fee),
    paymentFeePercent: parseQueryNumber(query.pfee ?? query.paymentFee),
    adsFeePercent: parseQueryNumber(query.afee ?? query.adsFee)
  }
}

export function hasBundlePricingShareQuery (query) {
  return ["platform", "items", "profit", "fee"].some((key) => Object.prototype.hasOwnProperty.call(query, key))
}

function serializeItems (items) {
  return normalizeBundleItems(items)
    .map((item) => [encodeURIComponent(item.name), item.unitCost, item.quantity].join("~"))
    .join("|")
}

function deserializeItems (value) {
  if (!value) {
    return []
  }

  return String(value)
    .split("|")
    .map((item, index) => {
      const [name = "", unitCost = "", quantity = ""] = item.split("~")

      return {
        id: `item-${index + 1}`,
        name: decodeURIComponent(name),
        unitCost: parseQueryNumber(unitCost),
        quantity: parseQuantity(quantity)
      }
    })
    .filter((item) => item.name || item.unitCost > 0 || item.quantity > 0)
}

function normalizeNumber (value) {
  const parsed = Number(value)
  if (Number.isNaN(parsed) || parsed < 0) {
    return 0
  }

  return parsed
}

function parseQueryNumber (value) {
  const parsed = Number(value)
  if (Number.isNaN(parsed) || parsed < 0) {
    return 0
  }

  return parsed
}

function parseQuantity (value) {
  const parsed = Math.floor(Number(value))
  if (Number.isNaN(parsed) || parsed < 0) {
    return 0
  }

  return parsed
}
