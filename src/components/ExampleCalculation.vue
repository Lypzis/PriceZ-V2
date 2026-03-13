<template>
  <q-card
    flat
    bordered
  >
    <q-card-section>
      <div class="text-h6">{{ props.title || t("components.example.defaultTitle") }}</div>

      <div
        v-if="props.scenario"
        class="q-mt-sm"
      >
        <div class="text-subtitle2">{{ t("components.example.scenario") }}</div>
        <div class="text-body2 text-grey-7 example-wrap">{{ props.scenario }}</div>
      </div>

      <div v-if="props.inputs.length" class="q-mt-md">
        <div class="text-subtitle2 q-mb-xs">{{ t("components.example.inputs") }}</div>
        <ul class="q-my-none">
          <li
            v-for="item in props.inputs"
            :key="item"
            class="q-mb-xs example-wrap"
          >
            {{ item }}
          </li>
        </ul>
      </div>

      <div v-if="props.result" class="q-mt-md">
        <div class="text-subtitle2">{{ t("components.example.expectedResult") }}</div>
        <div class="text-body2 text-grey-7 example-wrap">{{ props.result }}</div>
      </div>

      <slot />
    </q-card-section>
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
  scenario: {
    type: String,
    default: ""
  },
  inputs: {
    type: Array,
    default: () => []
  },
  result: {
    type: String,
    default: ""
  }
})
</script>

<style scoped>
.example-wrap {
  overflow-wrap: anywhere;
  word-break: break-word;
}
</style>
