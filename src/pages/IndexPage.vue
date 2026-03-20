<template>
  <q-page>
    <section class="hero-section">
      <div class="content-wrapper hero-grid">
        <div>
          <p class="text-overline text-primary text-weight-bold q-mb-sm">{{ t("home.overline") }}</p>
          <h1 class="text-h2 text-weight-bold q-my-none">
            {{ t("home.heroTitle") }}
          </h1>
          <p class="text-subtitle1 text-grey-8 q-mt-md q-mb-lg">
            {{ t("home.heroSubtitle") }}
          </p>
          <div class="row q-gutter-sm">
            <q-btn
              color="primary"
              no-caps
              :label="t('home.startCalculator')"
              :to="primaryCalculatorLink"
            />
            <q-btn
              outline
              color="primary"
              no-caps
              :label="t('home.learnMore')"
              :to="buildLocalizedPath(locale, '/about')"
            />
          </div>
        </div>
        <div class="hero-logo-wrap">
          <picture>
            <source
              :srcset="`${heroLogo192Webp} 192w, ${heroLogo384Webp} 384w`"
              sizes="(max-width: 699px) 180px, 280px"
              type="image/webp"
            >
            <source
              :srcset="`${heroLogo192Png} 192w, ${heroLogo384Png} 384w`"
              sizes="(max-width: 699px) 180px, 280px"
              type="image/png"
            >
            <img
              :src="heroLogo384Png"
              :alt="t('brand.logoAlt')"
              class="hero-logo"
              width="384"
              height="384"
              decoding="async"
              fetchpriority="high"
            >
          </picture>
        </div>
      </div>
    </section>

    <section class="section-block">
      <div class="content-wrapper">
        <h2 class="text-h4 q-mt-none q-mb-sm">{{ t("home.whatIsTitle") }}</h2>
        <p class="text-body1 text-grey-8 q-ma-none">
          {{ t("home.whatIsDescription") }}
        </p>
      </div>
    </section>

    <section
      id="calculators"
      class="section-block"
    >
      <div class="content-wrapper">
        <h2 class="text-h4 q-mt-none q-mb-sm">{{ t("home.toolsTitle") }}</h2>
        <p class="text-body1 text-grey-8 q-mt-none q-mb-lg">
          {{ t("home.toolsIntro") }}
        </p>

        <div class="calculator-grid">
          <q-card
            v-for="calculator in calculatorCards"
            :key="calculator.slug"
            flat
            bordered
            class="calculator-card"
          >
            <q-card-section>
              <RouterLink
                :to="calculator.to"
                class="calculator-card__title-link text-h6"
              >
                {{ calculator.title }}
              </RouterLink>
              <p class="text-body2 text-grey-7 q-mt-sm q-mb-none">
                {{ calculator.summary }}
              </p>
            </q-card-section>

            <q-separator />

            <q-card-actions class="calculator-card__actions">
              <q-btn
                flat
                color="primary"
                no-caps
                :label="t('home.openCalculatorFor', { platform: calculator.title })"
                :to="calculator.to"
              />
            </q-card-actions>
          </q-card>
        </div>

        <div class="utility-tool-grid q-mt-lg">
          <q-card
            flat
            bordered
            class="utility-tool-card"
          >
            <q-card-section>
              <div class="text-h6">{{ t("home.compareToolTitle") }}</div>
              <p class="text-body2 text-grey-7 q-mt-sm q-mb-none">
                {{ t("home.compareToolSummary") }}
              </p>
            </q-card-section>

            <q-separator />

            <q-card-actions align="right">
              <q-btn
                flat
                color="primary"
                no-caps
                :label="t('home.openComparisonTool')"
                :to="comparisonToolLink"
              />
            </q-card-actions>
          </q-card>

          <q-card
            flat
            bordered
            class="utility-tool-card"
          >
            <q-card-section>
              <div class="text-h6">{{ t("home.bundleToolTitle") }}</div>
              <p class="text-body2 text-grey-7 q-mt-sm q-mb-none">
                {{ t("home.bundleToolSummary") }}
              </p>
            </q-card-section>

            <q-separator />

            <q-card-actions align="right">
              <q-btn
                flat
                color="primary"
                no-caps
                :label="t('home.openBundleTool')"
                :to="bundleToolLink"
              />
            </q-card-actions>
          </q-card>

          <q-card
            flat
            bordered
            class="utility-tool-card"
          >
            <q-card-section>
              <div class="text-h6">{{ t("home.adSpendToolTitle") }}</div>
              <p class="text-body2 text-grey-7 q-mt-sm q-mb-none">
                {{ t("home.adSpendToolSummary") }}
              </p>
            </q-card-section>

            <q-separator />

            <q-card-actions align="right">
              <q-btn
                flat
                color="primary"
                no-caps
                :label="t('home.openAdSpendTool')"
                :to="adSpendToolLink"
              />
            </q-card-actions>
          </q-card>

          <q-card
            flat
            bordered
            class="utility-tool-card"
          >
            <q-card-section>
              <div class="text-h6">{{ t("home.feeAssumptionsToolTitle") }}</div>
              <p class="text-body2 text-grey-7 q-mt-sm q-mb-none">
                {{ t("home.feeAssumptionsToolSummary") }}
              </p>
            </q-card-section>

            <q-separator />

            <q-card-actions align="right">
              <q-btn
                flat
                color="primary"
                no-caps
                :label="t('home.openFeeAssumptionsTool')"
                :to="feeAssumptionsToolLink"
              />
            </q-card-actions>
          </q-card>

          <q-card
            flat
            bordered
            class="utility-tool-card"
          >
            <q-card-section>
              <div class="text-h6">{{ t("home.discountToolTitle") }}</div>
              <p class="text-body2 text-grey-7 q-mt-sm q-mb-none">
                {{ t("home.discountToolSummary") }}
              </p>
            </q-card-section>

            <q-separator />

            <q-card-actions align="right">
              <q-btn
                flat
                color="primary"
                no-caps
                :label="t('home.openDiscountTool')"
                :to="discountToolLink"
              />
            </q-card-actions>
          </q-card>
        </div>
      </div>
    </section>

    <section class="section-block">
      <div class="content-wrapper">
        <FAQSection
          :title="t('home.faqTitle')"
          :items="faqItems"
        />
      </div>
    </section>

  </q-page>
</template>

<script setup>
import { computed } from "vue"
import { RouterLink } from "vue-router"
import { useMeta } from "quasar"
import FAQSection from "src/components/FAQSection.vue"
import heroLogo192Png from "src/assets/logo-192.png"
import heroLogo384Png from "src/assets/logo-384.png"
import heroLogo192Webp from "src/assets/logo-192.webp"
import heroLogo384Webp from "src/assets/logo-384.webp"
import { calculators } from "src/data/calculators"
import { useI18nText } from "src/i18n"
import { buildLocalizedPath } from "src/utils/localeRouting"
import {
  buildAlternateLocaleLinks,
  buildCanonicalUrl,
  buildFaqSchema,
  buildItemListSchema,
  buildSocialMeta,
  buildStructuredDataScript,
  buildWebSiteSchema
} from "src/utils/seo"

const { locale, t, tm } = useI18nText()

const faqItems = computed(() => tm("home.faqItems") || [])
const localizedHomePath = computed(() => buildLocalizedPath(locale.value, "/"))
const homeCanonicalPath = computed(() => (locale.value === "pt-BR" ? localizedHomePath.value : "/"))
const alternateHomePaths = {
  en: buildLocalizedPath("en", "/"),
  "pt-BR": buildLocalizedPath("pt-BR", "/")
}
const calculatorCards = computed(() =>
  calculators.map((calculator) => ({
    slug: calculator.slug,
    title: t(`calculators.${calculator.key}.toolName`),
    summary: t(`calculators.${calculator.key}.summary`),
    to: buildLocalizedPath(locale.value, `/calculators/${calculator.slug}`)
  }))
)
const comparisonToolLink = computed(() => buildLocalizedPath(locale.value, "/compare-marketplaces"))
const bundleToolLink = computed(() => buildLocalizedPath(locale.value, "/bundle-pricing-calculator"))
const adSpendToolLink = computed(() => buildLocalizedPath(locale.value, "/ad-spend-roas-calculator"))
const feeAssumptionsToolLink = computed(() => buildLocalizedPath(locale.value, "/fee-assumptions"))
const discountToolLink = computed(() => buildLocalizedPath(locale.value, "/discount-impact-calculator"))
const homeWebSiteSchema = computed(() =>
  buildWebSiteSchema({
    description: t("home.meta.description"),
    path: homeCanonicalPath.value,
    inLanguage: locale.value
  })
)
const calculatorListSchema = computed(() =>
  buildItemListSchema(
    calculatorCards.value.map((calculator) => ({
      name: calculator.title,
      description: calculator.summary,
      path: calculator.to
    }))
  )
)
const homeFaqSchema = computed(() => buildFaqSchema(faqItems.value))

useMeta(() => ({
  title: t("home.meta.title"),
  meta: {
    description: {
      name: "description",
      content: t("home.meta.description")
    },
    keywords: {
      name: "keywords",
      content: t("home.meta.keywords")
    },
    ...buildSocialMeta({
      title: t("home.meta.title"),
      description: t("home.meta.description"),
      path: homeCanonicalPath.value,
      locale: locale.value
    })
  },
  link: {
    canonical: {
      rel: "canonical",
      href: buildCanonicalUrl(homeCanonicalPath.value)
    },
    ...buildAlternateLocaleLinks(alternateHomePaths, { xDefaultPath: "/" }),
    heroImage: {
      rel: "preload",
      as: "image",
      href: heroLogo384Webp,
      imagesrcset: `${heroLogo192Webp} 192w, ${heroLogo384Webp} 384w`,
      imagesizes: "(max-width: 699px) 180px, 280px"
    }
  },
  script: {
    websiteSchema: buildStructuredDataScript("home-website-schema", homeWebSiteSchema.value),
    calculatorListSchema: buildStructuredDataScript("home-item-list-schema", calculatorListSchema.value),
    faqSchema: buildStructuredDataScript("home-faq-schema", homeFaqSchema.value)
  }
}))

const primaryCalculatorLink = computed(() => calculatorCards.value[0]?.to || localizedHomePath.value)
</script>

<style scoped>
.content-wrapper {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 16px;
}

.hero-section {
  padding: 56px 0 40px;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  align-items: center;
}

.hero-logo-wrap {
  display: flex;
  justify-content: center;
}

.hero-logo {
  width: min(100%, 180px);
  height: auto;
  aspect-ratio: 1 / 1;
  object-fit: contain;
}

.section-block {
  padding: 40px 0;
}

.calculator-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

.calculator-card {
  height: 100%;
}

.calculator-card__actions {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 4px;
}

.utility-tool-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

.utility-tool-card {
  height: 100%;
}

.calculator-card__title-link {
  color: inherit;
  text-decoration: none;
}

.calculator-card__title-link:hover,
.calculator-card__title-link:focus-visible {
  color: var(--q-primary);
  text-decoration: underline;
}

@media (min-width: 700px) {
  .calculator-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .utility-tool-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .hero-section {
    padding: 72px 0 52px;
  }

  .hero-grid {
    grid-template-columns: minmax(0, 1fr) 280px;
    gap: 40px;
  }

  .hero-logo-wrap {
    justify-content: flex-end;
  }

  .hero-logo {
    width: min(100%, 280px);
  }

  .calculator-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
