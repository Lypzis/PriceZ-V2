<template>
  <div class="fullscreen bg-blue text-white text-center q-pa-md flex flex-center">
    <div>
      <div style="font-size: 30vh">
        404
      </div>

      <div class="text-h2" style="opacity:.4">
        {{ t("pages.notFound.title") }}
      </div>

      <q-btn
        class="q-mt-xl"
        color="white"
        text-color="blue"
        unelevated
        :to="buildLocalizedPath(locale, '/')"
        :label="t('pages.notFound.goHome')"
        no-caps
      />
    </div>
  </div>
</template>

<script setup>
import { useMeta } from "quasar"
import { useI18nText } from "src/i18n"
import { buildLocalizedPath } from "src/utils/localeRouting"

const { locale, t } = useI18nText()

useMeta(() => ({
  title: `${t("pages.notFound.title")} | PriceZ`,
  meta: {
    description: {
      name: "description",
      content: t("pages.notFound.description")
    },
    robots: {
      name: "robots",
      content: "noindex,follow"
    }
  }
}))
</script>
