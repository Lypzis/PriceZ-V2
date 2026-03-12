<template>
  <q-card
    flat
    bordered
  >
    <q-card-section>
      <div class="text-h6">{{ props.title || t("components.faq.defaultTitle") }}</div>
    </q-card-section>

    <q-separator />

    <q-list v-if="props.items.length">
      <q-expansion-item
        v-for="item in props.items"
        :key="item.question"
        icon="help_outline"
        :label="item.question"
      >
        <q-card>
          <q-card-section class="text-body2 text-grey-8">
            {{ item.answer }}
          </q-card-section>
        </q-card>
      </q-expansion-item>
    </q-list>

    <q-card-section
      v-else
      class="text-grey-7"
    >
      {{ t("components.faq.empty") }}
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
  items: {
    type: Array,
    default: () => []
  }
})
</script>
