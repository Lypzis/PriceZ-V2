<template>
  <q-card
    flat
    bordered
  >
    <q-card-section>
      <div class="text-h6">{{ props.title || t("components.calculationResult.defaultTitle") }}</div>
      <div
        v-if="props.description"
        class="text-body2 text-grey-7 q-mt-xs"
      >
        {{ props.description }}
      </div>
    </q-card-section>

    <q-separator />

    <q-list v-if="props.rows.length">
      <template
        v-for="(row, index) in props.rows"
        :key="row.key || `${row.kind || 'row'}-${row.label || index}`"
      >
        <q-separator
          v-if="row.kind === 'divider'"
          spaced
        />
        <q-item
          v-else-if="row.kind === 'heading'"
          dense
        >
          <q-item-section>
            <q-item-label class="text-subtitle2 text-weight-medium result-section-title">
              {{ row.label }}
            </q-item-label>
          </q-item-section>
        </q-item>
        <q-item v-else>
          <q-item-section>
            <q-item-label :class="row.featured ? 'text-weight-medium' : ''">
              {{ row.label }}
            </q-item-label>
          </q-item-section>
          <q-item-section side>
            <q-item-label
              class="text-weight-medium result-value"
              :class="[toneClass(row), row.featured ? 'result-value--featured' : '']"
            >
              {{ row.value }}
            </q-item-label>
          </q-item-section>
        </q-item>
      </template>
    </q-list>

    <q-card-section
      v-else
      class="text-grey-7"
    >
      {{ props.emptyMessage || t("components.calculationResult.empty") }}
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
  description: {
    type: String,
    default: ""
  },
  rows: {
    type: Array,
    default: () => []
  },
  emptyMessage: {
    type: String,
    default: ""
  }
})

function toneClass (row) {
  if (row?.tone === "profit") {
    return "result-value--profit"
  }

  if (row?.tone === "danger") {
    return "result-value--danger"
  }

  return "result-value--neutral"
}
</script>

<style scoped>
.result-value--profit {
  color: #22c55e;
}

.result-value--danger {
  color: #ef4444;
}

.result-value--neutral {
  color: #64748b;
}

:global(.body--dark) .result-value--neutral {
  color: #94a3b8;
}

.result-section-title {
  letter-spacing: 0.01em;
}

.result-value--featured {
  font-size: 1.25rem;
}
</style>
