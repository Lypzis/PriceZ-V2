<template>
  <footer class="site-footer">
    <div class="content-wrapper footer-content">
      <div class="footer-brand text-body2 text-grey-7">
        <img
          src="/icons/favicon-32x32.png"
          :alt="t('brand.iconAlt')"
          class="footer-logo"
          width="18"
          height="18"
          loading="lazy"
          decoding="async"
        >
        <span v-html="t('footer.copyright', { year: currentYear })" />
      </div>
      <div class="row items-center q-gutter-xs">
        <q-btn
          class="footer-link"
          flat
          dense
          no-caps
          size="sm"
          :label="t('footer.about')"
          :to="buildLocalizedPath(locale, '/about')"
        />
        <q-btn
          class="footer-link"
          flat
          dense
          no-caps
          size="sm"
          :label="t('footer.privacyPolicy')"
          :to="buildLocalizedPath(locale, '/privacy-policy')"
        />
        <q-btn
          class="footer-link"
          flat
          dense
          no-caps
          size="sm"
          :label="t('footer.terms')"
          :to="buildLocalizedPath(locale, '/terms')"
        />
        <q-btn
          class="footer-link"
          flat
          dense
          no-caps
          size="sm"
          :label="t('footer.contact')"
          :to="buildLocalizedPath(locale, '/contact')"
        />
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useI18nText } from "src/i18n"
import { buildLocalizedPath } from "src/utils/localeRouting"

const { locale, t } = useI18nText()
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.site-footer {
  background: #ffffff;
  border-top: 1px solid #e5e7eb;
  padding: 24px 0;
  color: #64748b;
}

.content-wrapper {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 16px;
}

.footer-content {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.footer-logo {
  width: 18px;
  height: 18px;
  object-fit: contain;
}

.footer-link {
  color: #475569;
}

:global(.body--dark) .site-footer {
  background: #0f172a;
  border-top-color: #1e293b;
  color: #94a3b8;
}

:global(.body--dark) .footer-link {
  color: #cbd5e1;
}
</style>
