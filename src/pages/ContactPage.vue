<template>
  <q-page padding>
    <div class="q-mx-auto" style="max-width: 860px">
      <h1 class="text-h4 q-mt-none q-mb-md">{{ t("pages.contact.title") }}</h1>
      <p class="text-body1 q-mt-none q-mb-sm">
        {{ t("pages.contact.p1") }}
      </p>
      <p class="text-body1 q-ma-none">
        <a
          href="mailto:me@example.com"
          class="text-primary"
        >
          me@example.com
        </a>
      </p>
    </div>
  </q-page>
</template>

<script setup>
import { useI18nText } from "src/i18n"

const { t } = useI18nText()
</script>
