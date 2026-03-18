export function calculatePrice (
  cost,
  shipping,
  desiredProfit,
  feePercent,
  paymentFeePercent = 0,
  adsFeePercent = 0
) {
  const fee = Number(feePercent) / 100
  const paymentFee = Number(paymentFeePercent) / 100
  const adsFee = Number(adsFeePercent) / 100
  const totalFee = fee + paymentFee + adsFee

  if (totalFee >= 1) {
    return 0
  }

  return (Number(cost) + Number(shipping) + Number(desiredProfit)) / (1 - totalFee)
}

export function calculatePriceForTargetMargin (
  cost,
  shipping,
  targetMarginPercent,
  feePercent,
  paymentFeePercent = 0,
  adsFeePercent = 0
) {
  const fee = Number(feePercent) / 100
  const paymentFee = Number(paymentFeePercent) / 100
  const adsFee = Number(adsFeePercent) / 100
  const targetMargin = Number(targetMarginPercent) / 100
  const totalShare = fee + paymentFee + adsFee + targetMargin

  if (totalShare >= 1) {
    return 0
  }

  return (Number(cost) + Number(shipping)) / (1 - totalShare)
}

export function calculateMetrics ({
  cost,
  shipping,
  desiredProfit,
  feePercent,
  paymentFeePercent = 0,
  adsFeePercent = 0
}) {
  const recommendedPrice = calculatePrice(
    cost,
    shipping,
    desiredProfit,
    feePercent,
    paymentFeePercent,
    adsFeePercent
  )

  if (recommendedPrice <= 0) {
    return {
      recommendedPrice: 0,
      marketplaceFeeValue: 0,
      paymentFeeValue: 0,
      adsFeeValue: 0,
      realizedProfit: 0,
      profitMargin: 0
    }
  }

  const marketplaceFeeValue = recommendedPrice * (Number(feePercent) / 100)
  const paymentFeeValue = recommendedPrice * (Number(paymentFeePercent) / 100)
  const adsFeeValue = recommendedPrice * (Number(adsFeePercent) / 100)
  const realizedProfit =
    recommendedPrice - marketplaceFeeValue - paymentFeeValue - adsFeeValue - Number(cost) - Number(shipping)
  const profitMargin = (realizedProfit / recommendedPrice) * 100

  return {
    recommendedPrice,
    marketplaceFeeValue,
    paymentFeeValue,
    adsFeeValue,
    realizedProfit,
    profitMargin
  }
}

export function calculateReverseMetrics ({
  salePrice,
  cost,
  shipping,
  feePercent,
  paymentFeePercent = 0,
  adsFeePercent = 0
}) {
  const normalizedSalePrice = Number(salePrice)
  const normalizedCost = Number(cost)
  const normalizedShipping = Number(shipping)
  const normalizedFeePercent = Number(feePercent)
  const normalizedPaymentFeePercent = Number(paymentFeePercent)
  const normalizedAdsFeePercent = Number(adsFeePercent)
  const totalFeePercent = normalizedFeePercent + normalizedPaymentFeePercent + normalizedAdsFeePercent

  if (normalizedSalePrice <= 0 || totalFeePercent >= 100) {
    return {
      marketplaceFeeValue: 0,
      paymentFeeValue: 0,
      adsFeeValue: 0,
      totalFeesValue: 0,
      realizedProfit: 0,
      profitMargin: 0
    }
  }

  const marketplaceFeeValue = normalizedSalePrice * (normalizedFeePercent / 100)
  const paymentFeeValue = normalizedSalePrice * (normalizedPaymentFeePercent / 100)
  const adsFeeValue = normalizedSalePrice * (normalizedAdsFeePercent / 100)
  const totalFeesValue = marketplaceFeeValue + paymentFeeValue + adsFeeValue
  const realizedProfit = normalizedSalePrice - totalFeesValue - normalizedCost - normalizedShipping
  const profitMargin = (realizedProfit / normalizedSalePrice) * 100

  return {
    marketplaceFeeValue,
    paymentFeeValue,
    adsFeeValue,
    totalFeesValue,
    realizedProfit,
    profitMargin
  }
}

export function calculateTargetMarginMetrics ({
  cost,
  shipping,
  targetMarginPercent,
  feePercent,
  paymentFeePercent = 0,
  adsFeePercent = 0
}) {
  const requiredPrice = calculatePriceForTargetMargin(
    cost,
    shipping,
    targetMarginPercent,
    feePercent,
    paymentFeePercent,
    adsFeePercent
  )

  if (requiredPrice <= 0) {
    return {
      requiredPrice: 0,
      marketplaceFeeValue: 0,
      paymentFeeValue: 0,
      adsFeeValue: 0,
      realizedProfit: 0,
      profitMargin: 0
    }
  }

  const marketplaceFeeValue = requiredPrice * (Number(feePercent) / 100)
  const paymentFeeValue = requiredPrice * (Number(paymentFeePercent) / 100)
  const adsFeeValue = requiredPrice * (Number(adsFeePercent) / 100)
  const realizedProfit =
    requiredPrice - marketplaceFeeValue - paymentFeeValue - adsFeeValue - Number(cost) - Number(shipping)
  const profitMargin = (realizedProfit / requiredPrice) * 100

  return {
    requiredPrice,
    marketplaceFeeValue,
    paymentFeeValue,
    adsFeeValue,
    realizedProfit,
    profitMargin
  }
}
