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
