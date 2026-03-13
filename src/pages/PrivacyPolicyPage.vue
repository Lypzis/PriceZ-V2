<template>
  <q-page padding>
    <div class="q-mx-auto" style="max-width: 860px">
      <h1 class="text-h4 q-mt-none q-mb-md">{{ t("pages.privacy.title") }}</h1>
      <p class="text-body1 q-mt-none q-mb-md">
        {{ t("pages.privacy.p1") }}
      </p>
      <p class="text-body1 q-ma-none">
        {{ t("pages.privacy.p2") }}
      </p>
      <p class="text-body1 q-mt-md q-mb-none">
        {{ t("pages.privacy.p3") }}
      </p>
      <p class="text-body1 q-mt-md q-mb-none">
        {{ t("pages.privacy.p4") }}
      </p>
    </div>
  </q-page>
</template>

<script setup>
import { useI18nText } from "src/i18n"

const { t } = useI18nText()
</script>
