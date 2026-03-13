<template>
  <ToolLayout
    v-if="calculator"
    :title="pageTitle"
    :subtitle="pageDescription"
  >
    <template #calculator-form>
      <div class="column q-gutter-md">
        <q-tabs
          v-model="calculatorMode"
          dense
          no-caps
          align="left"
          class="text-primary"
        >
          <q-tab
            name="single"
            :label="t('calculator.mode.single')"
          />
          <q-tab
            name="batch"
            :label="t('calculator.mode.batch')"
          />
        </q-tabs>

        <CalculatorForm
          v-if="calculatorMode === 'single'"
          :title="t('calculator.form.title')"
          :description="t('calculator.form.description')"
          @submit="handleSubmit"
        >
          <template #header-actions>
            <div class="column items-end">
              <q-toggle
                v-model="optionalFields.shipping"
                dense
                color="primary"
                :label="t('calculator.form.includeShipping')"
              />
              <q-toggle
                v-model="optionalFields.paymentFee"
                dense
                color="primary"
                :label="t('calculator.form.includePaymentFee')"
              />
              <q-toggle
                v-model="optionalFields.adsFee"
                dense
                color="primary"
                :label="t('calculator.form.includeAdsFee')"
              />
            </div>
          </template>

          <div class="column q-gutter-md">
            <q-input
              v-model.number="formState.productCost"
              type="number"
              :label="t('calculator.form.productCost')"
              outlined
              min="0"
              step="0.01"
            />
            <q-input
              v-if="optionalFields.shipping"
              v-model.number="formState.shipping"
              type="number"
              :label="t('calculator.form.shipping')"
              outlined
              min="0"
              step="0.01"
            />
            <q-input
              v-model.number="formState.feePercent"
              type="number"
              :label="t('calculator.form.marketplaceFee')"
              outlined
              min="0"
              max="99.99"
              step="0.01"
            />
            <q-input
              v-if="optionalFields.paymentFee"
              v-model.number="formState.paymentFeePercent"
              type="number"
              :label="t('calculator.form.paymentFee')"
              outlined
              min="0"
              max="99.99"
              step="0.01"
            />
            <q-input
              v-if="optionalFields.adsFee"
              v-model.number="formState.adsFeePercent"
              type="number"
              :label="t('calculator.form.adsFee')"
              outlined
              min="0"
              max="99.99"
              step="0.01"
            />
            <q-input
              v-model.number="formState.desiredProfit"
              type="number"
              :label="t('calculator.form.desiredProfit')"
              outlined
              min="0"
              step="0.01"
            />
          </div>
        </CalculatorForm>

        <q-card
          v-else
          flat
          bordered
        >
          <q-card-section>
            <div class="text-h6">{{ t("calculator.batch.title") }}</div>
            <div class="text-body2 text-grey-7 q-mt-xs">
              {{ t("calculator.batch.description") }}
            </div>
          </q-card-section>

          <q-separator />

          <q-card-section class="q-gutter-md">
            <q-file
              v-model="batchFile"
              :label="t('calculator.batch.fileLabel')"
              :hint="t('calculator.batch.dropHint')"
              outlined
              accept=".csv,text/csv"
              clearable
              hide-bottom-space
            />

            <div>
              <div class="text-subtitle2">{{ t("calculator.batch.expectedHeaders") }}</div>
              <ul class="q-mt-xs q-mb-none text-body2 text-grey-7">
                <li
                  v-for="item in batchExpectedList"
                  :key="item"
                >
                  {{ item }}
                </li>
              </ul>
              <div class="text-caption text-grey-7 q-mt-xs">{{ t("calculator.batch.outputNote") }}</div>
            </div>

            <q-banner
              v-if="batchValidationErrors.length"
              rounded
              class="bg-red-1 text-negative"
            >
              <div class="text-subtitle2">{{ t("calculator.batch.validationTitle") }}</div>
              <ul class="q-mt-xs q-mb-none">
                <li
                  v-for="item in batchValidationErrors"
                  :key="item"
                >
                  {{ item }}
                </li>
              </ul>
            </q-banner>

            <q-banner
              v-else-if="batchRowCount > 0"
              rounded
              class="bg-green-1 text-positive"
            >
              <div>{{ t("calculator.batch.rowsDetected", { count: batchRowCount }) }}</div>
              <div>{{ t("calculator.batch.headersOk") }}</div>
            </q-banner>

            <div v-if="batchPreviewRows.length">
              <div class="text-subtitle2 q-mb-sm">{{ t("calculator.batch.previewTitle") }}</div>
              <q-markup-table
                dense
                flat
                bordered
              >
                <thead>
                  <tr>
                    <th
                      v-for="header in batchPreviewHeaders"
                      :key="header"
                      class="text-left"
                    >
                      {{ header }}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="(row, rowIndex) in batchPreviewRows"
                    :key="`preview-${rowIndex}`"
                  >
                    <td
                      v-for="header in batchPreviewHeaders"
                      :key="`${rowIndex}-${header}`"
                    >
                      {{ row[header] }}
                    </td>
                  </tr>
                </tbody>
              </q-markup-table>
            </div>

            <div class="row justify-end">
              <q-btn
                outline
                no-caps
                class="q-mr-sm"
                :label="t('calculator.batch.downloadSample')"
                @click="downloadBatchSample"
              />
              <q-btn
                color="primary"
                no-caps
                :loading="batchProcessing"
                :disable="batchProcessing || !batchCanRun"
                :label="t('calculator.batch.run')"
                @click="handleBatchSubmit"
              />
            </div>
          </q-card-section>
        </q-card>
      </div>
    </template>

    <template #result>
      <div
        v-if="calculatorMode === 'single'"
        class="column q-gutter-sm"
      >
        <CalculationResult
          :title="t('calculator.result.title')"
          :description="t('calculator.result.description')"
          :rows="resultRows"
        />
        <div
          v-if="canShareResult"
          class="row justify-end q-gutter-sm"
        >
          <q-btn
            no-caps
            color="primary"
            icon="content_copy"
            :label="t('calculator.result.copyResult')"
            @click="copyResultSummary"
          />
          <q-btn
            outline
            no-caps
            color="primary"
            icon="link"
            :label="t('calculator.result.copyShareLink')"
            @click="copyShareLink"
          />
        </div>
      </div>

      <q-card
        v-else
        flat
        bordered
      >
        <q-card-section>
          <div class="text-h6">{{ t("calculator.result.title") }}</div>
          <div class="text-body2 text-grey-7 q-mt-xs">{{ t("calculator.result.description") }}</div>
        </q-card-section>
        <q-separator />
        <q-card-section>
          <div class="text-body1">
            {{ t("calculator.batch.processed", { count: batchProcessedCount }) }}
          </div>
          <div
            v-if="batchProcessed && !batchProcessedCount"
            class="text-body2 text-negative q-mt-sm"
          >
            {{ t("calculator.batch.noRows") }}
          </div>
          <div class="row justify-end q-mt-md">
            <q-btn
              color="primary"
              no-caps
              icon="download"
              :disable="!canDownloadBatchResult"
              :label="t('calculator.batch.download')"
              @click="downloadBatchResult"
            />
          </div>
        </q-card-section>
      </q-card>
    </template>

    <template #example>
      <ExampleCalculation
        :title="t('calculator.example.title')"
        :scenario="exampleScenario"
        :inputs="exampleInputs"
        :result="exampleResult"
      >
        <div
          v-if="calculatorMode === 'single'"
          class="q-mt-md"
        >
          <div class="text-subtitle2 q-mb-xs">{{ t("calculator.example.compute") }}</div>
          <div class="text-body2 text-grey-8">{{ t("calculator.example.line1") }}</div>
          <div class="text-body2 text-grey-8">{{ t("calculator.example.line2") }}</div>
          <div class="text-body2 text-grey-8">{{ t("calculator.example.line3") }}</div>
        </div>

        <div
          v-if="calculatorMode === 'single'"
          class="q-mt-md"
        >
          <div class="text-subtitle2 q-mb-xs">{{ t("calculator.example.verify") }}</div>
          <div class="text-body2 text-grey-8">{{ t("calculator.example.feeLine") }}</div>
          <div class="text-body2 text-grey-8">{{ t("calculator.example.profitLine") }}</div>
          <div class="text-body2 text-positive text-weight-medium">{{ t("calculator.example.correct") }}</div>
        </div>
      </ExampleCalculation>
    </template>

    <template #platform-info>
      <PlatformInfo
        :title="t('calculator.platformInfoTitle')"
        :summary="marketplaceSummary"
        :highlights="platformHighlights"
      >
        <p
          v-if="marketplaceNotice"
          class="text-caption text-grey-7 q-mt-md q-mb-none"
        >
          {{ marketplaceNotice }}
        </p>
      </PlatformInfo>
    </template>

    <template #faq>
      <FAQSection
        :title="t('calculator.faqTitle')"
        :items="faqItems"
      />
    </template>
  </ToolLayout>

  <ToolLayout
    v-else
    :title="t('calculator.fallbackTitle')"
  >
    <q-banner
      class="bg-red-1 text-negative"
      rounded
    >
      {{ t("calculator.unknownPlatform", { platform }) }}
    </q-banner>
  </ToolLayout>
</template>

<script setup>
import { computed, onMounted, ref, watch } from "vue"
import { useMeta, useQuasar } from "quasar"
import { useRoute, useRouter } from "vue-router"
import CalculatorForm from "src/components/CalculatorForm.vue"
import CalculationResult from "src/components/CalculationResult.vue"
import ExampleCalculation from "src/components/ExampleCalculation.vue"
import FAQSection from "src/components/FAQSection.vue"
import PlatformInfo from "src/components/PlatformInfo.vue"
import ToolLayout from "src/components/ToolLayout.vue"
import { useBlockingProgress } from "src/composables/useBlockingProgress"
import { useSingleCalculator } from "src/composables/useSingleCalculator"
import { calculators } from "src/data/calculators"
import { useI18nText } from "src/i18n"
import { analyzeBatchCsv, processBatchRows, stringifyCsv } from "src/utils/batchCsv"

const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const { locale, t, tm } = useI18nText()
const { runBlockingProgress } = useBlockingProgress()
const batchSampleCsvUrl = new URL("../../assets/pricez_sample_10_rows.csv", import.meta.url).href

const platform = computed(() => {
  const directPlatform = String(route.params.platform || "")
  if (directPlatform) {
    return directPlatform
  }

  const shortcut = String(route.params.shortcut || "")
  if (!shortcut) {
    return ""
  }

  return calculators.find((item) => item.shortPath === shortcut)?.slug || ""
})

const calculator = computed(() => calculators.find((item) => item.slug === platform.value))

const calculatorName = computed(() => {
  if (!calculator.value) {
    return ""
  }

  return t(`calculators.${calculator.value.key}.name`)
})

const calculatorToolName = computed(() => {
  if (!calculator.value) {
    return ""
  }

  return t(`calculators.${calculator.value.key}.toolName`)
})

const calculatorMode = ref("single")
const batchFile = ref(null)
const batchProcessed = ref(false)
const batchProcessedRows = ref([])
const batchProcessing = ref(false)
const batchPreviewRows = ref([])
const batchPreviewHeaders = ref([])
const batchParsedRows = ref([])
const batchValidationErrors = ref([])

const pageTitle = computed(() => calculatorToolName.value || t("calculator.fallbackTitle"))

const pageDescription = computed(() => {
  if (!calculator.value) {
    return ""
  }

  return t("calculator.pageDescription", { platform: calculatorName.value })
})

const marketplaceSummary = computed(() => {
  if (!calculator.value) {
    return ""
  }

  const value = tm(`calculators.${calculator.value.key}.marketplaceInfo.description`)
  return typeof value === "string" ? value : ""
})

const platformHighlights = computed(() => {
  if (!calculator.value) {
    return tm("calculator.fallbackHighlights") || []
  }

  const localized = tm(`calculators.${calculator.value.key}.marketplaceInfo.highlights`)
  if (Array.isArray(localized) && localized.length) {
    return localized
  }

  return tm("calculator.fallbackHighlights") || []
})

const marketplaceNotice = computed(() => {
  if (!calculator.value) {
    return ""
  }

  const value = tm(`calculators.${calculator.value.key}.marketplaceInfo.notice`)
  return typeof value === "string" ? value : ""
})
const batchProcessedCount = computed(() => batchProcessedRows.value.length)
const canDownloadBatchResult = computed(() => batchProcessedRows.value.length > 0)
const batchExpectedList = computed(() => tm("calculator.batch.expectedList") || [])
const batchRowCount = computed(() => batchParsedRows.value.length)
const batchCanRun = computed(() => batchParsedRows.value.length > 0 && batchValidationErrors.value.length === 0)
const {
  formState,
  optionalFields,
  resultRows,
  canShareResult,
  handleSubmit,
  copyShareLink,
  copyResultSummary,
  applySharedQueryState,
  exampleScenario,
  exampleInputs,
  exampleResult
} = useSingleCalculator({
  t,
  tm,
  locale,
  calculator,
  platform,
  calculatorName,
  route,
  router,
  notify: $q.notify
})

const faqItems = computed(() => [
  {
    question: t("calculator.faq.whatIsFee", {
      platform: calculatorName.value || t("calculator.fallbackTitle")
    }),
    answer: marketplaceSummary.value || t("calculator.faq.defaultFeeAnswer")
  },
  {
    question: t("calculator.faq.marginQuestion"),
    answer: t("calculator.faq.marginAnswer")
  },
  {
    question: t("calculator.faq.sellPriceQuestion"),
    answer: t("calculator.faq.sellPriceAnswer")
  }
])

const faqSchemaJson = computed(() =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.value.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  })
)

useMeta(() => ({
  title: calculator.value ? `${pageTitle.value} | PriceZ` : t("calculator.meta.fallbackTitle"),
  meta: {
    description: {
      name: "description",
      content: pageDescription.value || t("calculator.meta.fallbackDescription")
    }
  },
  script: {
    faqSchema: {
      id: "calculator-faq-schema",
      type: "application/ld+json",
      innerHTML: faqSchemaJson.value
    }
  }
}))

onMounted(() => {
  applySharedQueryState()
})

watch(batchFile, () => {
  void validateBatchFile()
})

async function handleBatchSubmit () {
  if (batchProcessing.value) {
    return
  }

  if (!batchCanRun.value) {
    $q.notify({
      type: "negative",
      message: t("calculator.batch.fixErrors")
    })
    return
  }

  batchProcessing.value = true

  try {
    const rows = await runBlockingProgress({
      message: t("calculator.batch.processing"),
      task: () => Promise.resolve(processBatchRows(batchParsedRows.value))
    })

    batchProcessedRows.value = rows
    batchProcessed.value = true
    $q.notify({
      type: "positive",
      position: "bottom",
      message: t("calculator.batch.done")
    })
  } catch {
    $q.notify({
      type: "negative",
      message: t("calculator.batch.unsupported")
    })
  } finally {
    batchProcessing.value = false
  }
}

async function validateBatchFile () {
  const file = extractFile(batchFile.value)
  batchProcessedRows.value = []
  batchProcessed.value = false
  batchParsedRows.value = []
  batchPreviewRows.value = []
  batchPreviewHeaders.value = []
  batchValidationErrors.value = []

  if (!file) {
    return
  }

  const fileName = String(file.name || "").toLowerCase()
  if (!fileName.endsWith(".csv")) {
    batchValidationErrors.value = [t("calculator.batch.unsupported")]
    return
  }

  try {
    const content = await file.text()
    const analysis = analyzeBatchCsv(content, { previewLimit: 5, maxErrors: 20 })

    batchParsedRows.value = analysis.rows
    batchPreviewRows.value = analysis.previewRows
    batchPreviewHeaders.value = analysis.headers.slice(0, 8)
    batchValidationErrors.value = analysis.errors.map(formatBatchValidationError)
  } catch {
    batchValidationErrors.value = [t("calculator.batch.invalidCsv")]
  }
}

function downloadBatchResult () {
  if (!canDownloadBatchResult.value) {
    return
  }

  const csvOutput = stringifyCsv(batchProcessedRows.value)
  const blob = new Blob([csvOutput], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = `${calculator.value?.slug || "calculator"}-batch-result.csv`
  link.click()
  URL.revokeObjectURL(url)

  batchFile.value = null
  batchProcessedRows.value = []
  batchProcessed.value = false
  batchParsedRows.value = []
  batchPreviewRows.value = []
  batchPreviewHeaders.value = []
  batchValidationErrors.value = []
}

function downloadBatchSample () {
  const link = document.createElement("a")
  link.href = batchSampleCsvUrl
  link.download = "pricez_sample_10_rows.csv"
  link.click()
}

function extractFile (value) {
  if (!value) {
    return null
  }

  return Array.isArray(value) ? value[0] || null : value
}

function formatBatchValidationError (error) {
  if (!error || !error.code) {
    return t("calculator.batch.invalidCsv")
  }

  if (error.code === "empty_file") {
    return t("calculator.batch.errorEmptyFile")
  }
  if (error.code === "missing_header") {
    return t("calculator.batch.errorMissingHeader", { field: error.field })
  }
  if (error.code === "required") {
    return t("calculator.batch.errorRequired", { row: error.row, field: error.field })
  }
  if (error.code === "invalid_number") {
    return t("calculator.batch.errorInvalidNumber", { row: error.row, field: error.field })
  }
  if (error.code === "negative") {
    return t("calculator.batch.errorNegative", { row: error.row, field: error.field })
  }
  if (error.code === "percent_range") {
    return t("calculator.batch.errorPercentRange", { row: error.row, field: error.field })
  }

  return t("calculator.batch.invalidCsv")
}
</script>
