<template>
  <q-page padding>
    <div class="q-mx-auto" style="max-width: 860px">
      <h1 class="text-h4 q-mt-none q-mb-md">{{ t("pages.terms.title") }}</h1>
      <p class="text-body1 q-mt-none q-mb-md">
        {{ t("pages.terms.p1") }}
      </p>
      <p class="text-body1 q-ma-none">
        {{ t("pages.terms.p2") }}
      </p>
      <p class="text-body1 q-mt-md q-mb-none">
        {{ t("pages.terms.p3") }}
      </p>
      <p class="text-body1 q-mt-md q-mb-none">
        {{ t("pages.terms.p4") }}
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
  title: `${t("pages.terms.title")} | PriceZ`,
  meta: {
    description: {
      name: "description",
      content: t("pages.terms.p1")
    },
    ...buildSocialMeta({
      title: `${t("pages.terms.title")} | PriceZ`,
      description: t("pages.terms.p1"),
      path: buildLocalizedPath(locale.value, "/terms"),
      locale: locale.value
    })
  },
  link: {
    canonical: {
      rel: "canonical",
      href: buildCanonicalUrl(buildLocalizedPath(locale.value, "/terms"))
    },
    ...buildAlternateLocaleLinks({
      en: buildLocalizedPath("en", "/terms"),
      "pt-BR": buildLocalizedPath("pt-BR", "/terms")
    })
  }
}))
</script>
