<template>
  <q-card
    flat
    bordered
  >
    <q-card-section>
      <div class="row items-start justify-between q-col-gutter-md">
        <div class="col">
          <div class="text-h6">{{ props.title || t("components.calculatorForm.defaultTitle") }}</div>
          <div
            v-if="props.description"
            class="text-body2 text-grey-7 q-mt-xs"
          >
            {{ props.description }}
          </div>
        </div>
        <div class="col-auto">
          <slot name="header-actions" />
        </div>
      </div>
    </q-card-section>

    <q-separator />

    <q-form
      class="q-pa-md"
      @submit.prevent="handleSubmit"
    >
      <slot />

      <div class="row justify-end q-mt-md">
        <q-btn
          color="primary"
          type="submit"
          :label="props.submitLabel || t('components.calculatorForm.submit')"
          :loading="props.loading"
        />
      </div>
    </q-form>
  </q-card>
</template>

<script setup>
import { useI18nText } from "src/i18n"

const { t } = useI18nText()

const props = defineProps({
  title: {
    type: String,
    default: ""
  },
  description: {
    type: String,
    default: ""
  },
  submitLabel: {
    type: String,
    default: ""
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(["submit"])

function handleSubmit () {
  emit("submit")
}
</script>
