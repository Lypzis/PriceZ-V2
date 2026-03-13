export const CUSTOM_PRESET_ID = "custom"

export function findMatchingPresetId (presets, formState, optionalFields) {
  const match = (presets || []).find((preset) => doesStateMatchPreset(formState, optionalFields, preset))
  return match?.id || CUSTOM_PRESET_ID
}

export function applyPresetToState (formState, optionalFields, preset) {
  if (!preset) {
    return {
      formState: { ...formState },
      optionalFields: { ...optionalFields }
    }
  }

  const nextFormState = {
    ...formState,
    feePercent: normalizePresetNumber(preset.feePercent),
    paymentFeePercent: normalizePresetNumber(preset.paymentFeePercent),
    adsFeePercent: normalizePresetNumber(preset.adsFeePercent)
  }
  const nextOptionalFields = {
    ...optionalFields,
    paymentFee: normalizePresetNumber(preset.paymentFeePercent) > 0,
    adsFee: normalizePresetNumber(preset.adsFeePercent) > 0
  }

  if (Object.prototype.hasOwnProperty.call(preset, "shipping")) {
    nextFormState.shipping = normalizePresetNumber(preset.shipping)
    nextOptionalFields.shipping = true
  }

  return {
    formState: nextFormState,
    optionalFields: nextOptionalFields
  }
}

function doesStateMatchPreset (formState, optionalFields, preset) {
  if (!preset) {
    return false
  }

  if (normalizePresetNumber(formState.feePercent) !== normalizePresetNumber(preset.feePercent)) {
    return false
  }

  const presetPaymentFee = normalizePresetNumber(preset.paymentFeePercent)
  if (Boolean(optionalFields.paymentFee) !== (presetPaymentFee > 0)) {
    return false
  }
  if (normalizePresetNumber(formState.paymentFeePercent) !== presetPaymentFee) {
    return false
  }

  const presetAdsFee = normalizePresetNumber(preset.adsFeePercent)
  if (Boolean(optionalFields.adsFee) !== (presetAdsFee > 0)) {
    return false
  }
  if (normalizePresetNumber(formState.adsFeePercent) !== presetAdsFee) {
    return false
  }

  if (Object.prototype.hasOwnProperty.call(preset, "shipping")) {
    if (!optionalFields.shipping) {
      return false
    }

    if (normalizePresetNumber(formState.shipping) !== normalizePresetNumber(preset.shipping)) {
      return false
    }
  }

  return true
}

function normalizePresetNumber (value) {
  const parsed = Number(value)
  if (Number.isNaN(parsed) || parsed < 0) {
    return 0
  }

  return parsed
}
