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
import { useMeta } from "quasar"
import { useI18nText } from "src/i18n"
import { buildLocalizedPath } from "src/utils/localeRouting"
import { buildAlternateLocaleLinks, buildCanonicalUrl, buildSocialMeta } from "src/utils/seo"

const { locale, t } = useI18nText()

useMeta(() => ({
  title: `${t("pages.privacy.title")} | PriceZ`,
  meta: {
    description: {
      name: "description",
      content: t("pages.privacy.p1")
    },
    ...buildSocialMeta({
      title: `${t("pages.privacy.title")} | PriceZ`,
      description: t("pages.privacy.p1"),
      path: buildLocalizedPath(locale.value, "/privacy-policy"),
      locale: locale.value
    })
  },
  link: {
    canonical: {
      rel: "canonical",
      href: buildCanonicalUrl(buildLocalizedPath(locale.value, "/privacy-policy"))
    },
    ...buildAlternateLocaleLinks({
      en: buildLocalizedPath("en", "/privacy-policy"),
      "pt-BR": buildLocalizedPath("pt-BR", "/privacy-policy")
    })
  }
}))
</script>
