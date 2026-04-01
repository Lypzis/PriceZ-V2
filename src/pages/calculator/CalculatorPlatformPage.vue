<template>
  <ToolLayout
    v-if="calculatorPageAvailable"
    :title="pageTitle"
    :subtitle="pageDescription"
  >
    <template #calculator-form>
      <div class="column">
        <q-tabs
          v-model="calculatorMode"
          dense
          no-caps
          align="left"
          class="text-primary q-mb-sm"
          :aria-label="t('calculator.mode.selector')"
        >
          <q-tab
            name="single"
            :label="t('calculator.mode.single')"
            class="q-mr-md"
          />
          <q-tab
            name="target-margin"
            :label="t('calculator.mode.targetMargin')"
            class="q-mr-md"
          />
          <q-tab
            name="batch"
            :label="t('calculator.mode.batch')"
            class="q-mr-md"
          />
          <q-tab
            name="reverse"
            :label="t('calculator.mode.reverse')"
            class="q-mr-md"
          />
        </q-tabs>

        <CalculatorForm
          v-if="calculatorMode === 'single'"
          :title="t('calculator.form.title')"
          :description="singleFormDescription"
          @submit="handleSubmit"
        >
          <template #header-actions>
            <div class="column items-end calculator-header-toggles">
              <q-toggle
                v-model="optionalFields.shipping"
                class="calculator-option-toggle"
                color="primary"
                :label="t('calculator.form.includeShipping')"
              />
              <q-toggle
                v-model="optionalFields.paymentFee"
                class="calculator-option-toggle"
                color="primary"
                :label="t('calculator.form.includePaymentFee')"
              />
              <q-toggle
                v-model="optionalFields.adsFee"
                class="calculator-option-toggle"
                color="primary"
                :label="t('calculator.form.includeAdsFee')"
              />
            </div>
          </template>

          <div class="column q-gutter-md">
            <q-select
              v-if="calculatorPresetOptions.length"
              v-model="singlePresetSelection"
              outlined
              emit-value
              map-options
              :label="t('calculator.preset.label')"
              :hint="t('calculator.preset.hint')"
              :options="calculatorPresetOptions"
            />
            <q-banner
              v-if="activeSinglePresetDescription"
              dense
              rounded
              class="bg-blue-1 text-primary"
            >
              <div>{{ activeSinglePresetDescription }}</div>
              <div
                v-if="activeSinglePresetNote"
                class="text-caption q-mt-xs"
              >
                {{ activeSinglePresetNote }}
              </div>
            </q-banner>
            <q-banner
              dense
              rounded
              class="break-even-banner"
              :class="isDarkMode ? 'break-even-banner--dark' : 'bg-grey-2 text-grey-9'"
            >
              <div class="row items-center q-col-gutter-sm break-even-banner__content">
                <div class="col">
                  <div class="text-body2">{{ t("calculator.form.breakEvenHint") }}</div>
                </div>
                <div class="col-auto break-even-banner__action">
                  <q-btn
                    color="primary"
                    icon="calculate"
                    :label="t('calculator.form.breakEvenCta')"
                    @click="activateBreakEvenTarget"
                  />
                </div>
              </div>
            </q-banner>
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

        <CalculatorForm
          v-else-if="calculatorMode === 'target-margin'"
          :title="t('calculator.targetMargin.title')"
          :description="targetMarginFormDescription"
          @submit="handleTargetMarginSubmit"
        >
          <template #header-actions>
            <div class="column items-end calculator-header-toggles">
              <q-toggle
                v-model="targetMarginOptionalFields.shipping"
                class="calculator-option-toggle"
                color="primary"
                :label="t('calculator.form.includeShipping')"
              />
              <q-toggle
                v-model="targetMarginOptionalFields.paymentFee"
                class="calculator-option-toggle"
                color="primary"
                :label="t('calculator.form.includePaymentFee')"
              />
              <q-toggle
                v-model="targetMarginOptionalFields.adsFee"
                class="calculator-option-toggle"
                color="primary"
                :label="t('calculator.form.includeAdsFee')"
              />
            </div>
          </template>

          <div class="column q-gutter-md">
            <q-select
              v-if="calculatorPresetOptions.length"
              v-model="targetMarginPresetSelection"
              outlined
              emit-value
              map-options
              :label="t('calculator.preset.label')"
              :hint="t('calculator.preset.hint')"
              :options="calculatorPresetOptions"
            />
            <q-banner
              v-if="activeTargetMarginPresetDescription"
              dense
              rounded
              class="bg-blue-1 text-primary"
            >
              <div>{{ activeTargetMarginPresetDescription }}</div>
              <div
                v-if="activeTargetMarginPresetNote"
                class="text-caption q-mt-xs"
              >
                {{ activeTargetMarginPresetNote }}
              </div>
            </q-banner>
            <q-input
              v-model.number="targetMarginFormState.productCost"
              type="number"
              :label="t('calculator.form.productCost')"
              outlined
              min="0"
              step="0.01"
            />
            <q-input
              v-if="targetMarginOptionalFields.shipping"
              v-model.number="targetMarginFormState.shipping"
              type="number"
              :label="t('calculator.form.shipping')"
              outlined
              min="0"
              step="0.01"
            />
            <q-input
              v-model.number="targetMarginFormState.feePercent"
              type="number"
              :label="t('calculator.form.marketplaceFee')"
              outlined
              min="0"
              max="99.99"
              step="0.01"
            />
            <q-input
              v-if="targetMarginOptionalFields.paymentFee"
              v-model.number="targetMarginFormState.paymentFeePercent"
              type="number"
              :label="t('calculator.form.paymentFee')"
              outlined
              min="0"
              max="99.99"
              step="0.01"
            />
            <q-input
              v-if="targetMarginOptionalFields.adsFee"
              v-model.number="targetMarginFormState.adsFeePercent"
              type="number"
              :label="t('calculator.form.adsFee')"
              outlined
              min="0"
              max="99.99"
              step="0.01"
            />
            <q-input
              v-model.number="targetMarginFormState.targetMargin"
              type="number"
              :label="t('calculator.targetMargin.targetMargin')"
              outlined
              min="0"
              max="99.99"
              step="0.01"
            />
          </div>
        </CalculatorForm>

        <CalculatorForm
          v-else-if="calculatorMode === 'reverse'"
          :title="t('calculator.reverse.title')"
          :description="t('calculator.reverse.description')"
          @submit="handleReverseSubmit"
        >
          <template #header-actions>
            <div class="column items-end calculator-header-toggles">
              <q-toggle
                v-model="reverseOptionalFields.shipping"
                class="calculator-option-toggle"
                color="primary"
                :label="t('calculator.form.includeShipping')"
              />
              <q-toggle
                v-model="reverseOptionalFields.paymentFee"
                class="calculator-option-toggle"
                color="primary"
                :label="t('calculator.form.includePaymentFee')"
              />
              <q-toggle
                v-model="reverseOptionalFields.adsFee"
                class="calculator-option-toggle"
                color="primary"
                :label="t('calculator.form.includeAdsFee')"
              />
            </div>
          </template>

          <div class="column q-gutter-md">
            <q-select
              v-if="calculatorPresetOptions.length"
              v-model="reversePresetSelection"
              outlined
              emit-value
              map-options
              :label="t('calculator.preset.label')"
              :hint="t('calculator.preset.hint')"
              :options="calculatorPresetOptions"
            />
            <q-banner
              v-if="activeReversePresetDescription"
              dense
              rounded
              class="bg-blue-1 text-primary"
            >
              <div>{{ activeReversePresetDescription }}</div>
              <div
                v-if="activeReversePresetNote"
                class="text-caption q-mt-xs"
              >
                {{ activeReversePresetNote }}
              </div>
            </q-banner>
            <q-input
              v-model.number="reverseFormState.salePrice"
              type="number"
              :label="t('calculator.reverse.salePrice')"
              outlined
              min="0"
              step="0.01"
            />
            <q-input
              v-model.number="reverseFormState.productCost"
              type="number"
              :label="t('calculator.form.productCost')"
              outlined
              min="0"
              step="0.01"
            />
            <q-input
              v-if="reverseOptionalFields.shipping"
              v-model.number="reverseFormState.shipping"
              type="number"
              :label="t('calculator.form.shipping')"
              outlined
              min="0"
              step="0.01"
            />
            <q-input
              v-model.number="reverseFormState.feePercent"
              type="number"
              :label="t('calculator.form.marketplaceFee')"
              outlined
              min="0"
              max="99.99"
              step="0.01"
            />
            <q-input
              v-if="reverseOptionalFields.paymentFee"
              v-model.number="reverseFormState.paymentFeePercent"
              type="number"
              :label="t('calculator.form.paymentFee')"
              outlined
              min="0"
              max="99.99"
              step="0.01"
            />
            <q-input
              v-if="reverseOptionalFields.adsFee"
              v-model.number="reverseFormState.adsFeePercent"
              type="number"
              :label="t('calculator.form.adsFee')"
              outlined
              min="0"
              max="99.99"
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

          <q-card-section class="q-gutter-md batch-section">
            <q-file
              v-model="batchFile"
              :label="t('calculator.batch.fileLabel')"
              :hint="t('calculator.batch.dropHint')"
              outlined
              :accept="SUPPORTED_BATCH_FILE_ACCEPT"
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

            <q-card
              v-if="batchSourceHeaders.length"
              flat
              bordered
              class="batch-summary-card"
            >
              <q-card-section class="q-gutter-y-sm">
                <div class="text-subtitle2">{{ t("calculator.batch.summaryTitle") }}</div>
                <div class="text-body2 text-grey-7">
                  {{ t("calculator.batch.columnsDetected", { count: batchSourceHeaders.length }) }}
                </div>
                <div class="text-body2 text-grey-7">
                  {{ t("calculator.batch.rowsDetected", { count: batchRowCount }) }}
                </div>
                <div
                  v-if="batchResolvedMappingEntries.length"
                  class="q-mt-sm"
                >
                  <div class="text-body2 text-weight-medium">{{ t("calculator.batch.mappedTitle") }}</div>
                  <ul class="q-mt-xs q-mb-none text-body2 text-grey-7">
                    <li
                      v-for="entry in batchResolvedMappingEntries"
                      :key="entry.field"
                    >
                      {{ t("calculator.batch.mappingApplied", { field: entry.label, column: entry.source }) }}
                    </li>
                  </ul>
                </div>
              </q-card-section>
            </q-card>

            <q-card
              v-if="batchMappingFields.length"
              flat
              bordered
              class="batch-mapping-card"
            >
              <q-card-section>
                <div class="text-subtitle2">{{ t("calculator.batch.mappingTitle") }}</div>
                <div class="text-body2 text-grey-7 q-mt-xs">
                  {{ t("calculator.batch.mappingDescription") }}
                </div>

                <div class="row q-col-gutter-md q-mt-sm">
                  <div
                    v-for="field in batchMappingFields"
                    :key="field"
                    class="col-12 col-md-6"
                  >
                    <q-select
                      v-model="batchHeaderMappings[field]"
                      outlined
                      dense
                      clearable
                      emit-value
                      map-options
                      :label="t('calculator.batch.mappingSelect', { field: getBatchFieldLabel(field) })"
                      :options="buildBatchHeaderOptions(field)"
                    />
                  </div>
                </div>
              </q-card-section>
            </q-card>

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

            <div class="row justify-end batch-actions">
              <q-btn
                outline
                no-caps
                class="batch-action-btn"
                :label="t('calculator.batch.downloadSample')"
                @click="downloadBatchSample"
              />
              <q-btn
                v-if="canDownloadBatchErrors"
                outline
                no-caps
                color="negative"
                class="batch-action-btn"
                :label="t('calculator.batch.downloadErrors')"
                @click="downloadBatchErrors"
              />
              <q-btn
                color="primary"
                no-caps
                class="batch-action-btn"
                :loading="batchProcessing"
                :disable="batchProcessing || !batchCanRun"
                :label="t('calculator.batch.run')"
                @click="handleBatchSubmit"
              />
            </div>

            <div
              v-if="showBatchPreview"
              class="batch-preview"
            >
              <div class="text-subtitle2 q-mb-sm">{{ t("calculator.batch.previewTitle") }}</div>
              <div class="batch-preview-table-wrap">
                <q-markup-table
                  dense
                  flat
                  bordered
                  class="batch-preview-table"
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
            </div>
          </q-card-section>
        </q-card>
      </div>
    </template>

    <template #result>
      <div
        v-if="calculatorMode === 'single'"
        class="column"
      >
        <CalculationResult
          :title="t('calculator.result.title')"
          :description="singleResultDescription"
          :rows="resultRows"
        />
        <q-banner
          v-if="isBreakEvenTarget && canShareResult"
          dense
          rounded
          class="bg-green-1 text-positive q-mt-sm"
        >
          {{ t("calculator.result.breakEvenHelper") }}
        </q-banner>
        <div
          v-if="canShareResult"
          class="row justify-end q-gutter-sm q-mt-sm"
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

      <div
        v-else-if="calculatorMode === 'target-margin'"
        class="column"
      >
        <CalculationResult
          :title="t('calculator.result.title')"
          :description="targetMarginResultDescription"
          :rows="targetMarginResultRows"
        />
        <div
          v-if="targetMarginCanShareResult"
          class="row justify-end q-gutter-sm q-mt-sm"
        >
          <q-btn
            no-caps
            color="primary"
            icon="content_copy"
            :label="t('calculator.result.copyResult')"
            @click="copyTargetMarginResultSummary"
          />
          <q-btn
            outline
            no-caps
            color="primary"
            icon="link"
            :label="t('calculator.result.copyShareLink')"
            @click="copyTargetMarginShareLink"
          />
        </div>
      </div>

      <div
        v-else-if="calculatorMode === 'reverse'"
        class="column"
      >
        <CalculationResult
          :title="t('calculator.result.title')"
          :description="t('calculator.reverse.resultDescription')"
          :rows="reverseResultRows"
        />
        <div
          v-if="reverseCanShareResult"
          class="row justify-end q-gutter-sm q-mt-sm"
        >
          <q-btn
            no-caps
            color="primary"
            icon="content_copy"
            :label="t('calculator.result.copyResult')"
            @click="copyReverseResultSummary"
          />
          <q-btn
            outline
            no-caps
            color="primary"
            icon="link"
            :label="t('calculator.result.copyShareLink')"
            @click="copyReverseShareLink"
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
        :scenario="activeExampleScenario"
        :inputs="activeExampleInputs"
        :result="activeExampleResult"
      >
        <div
          v-if="calculatorMode === 'single'"
          class="q-mt-md"
        >
          <div class="text-subtitle2 q-mb-xs">{{ t("calculator.example.compute") }}</div>
          <div
            v-for="line in exampleComputationLines"
            :key="line"
            class="text-body2 text-grey-8"
          >
            {{ line }}
          </div>
        </div>

        <div
          v-if="calculatorMode === 'single'"
          class="q-mt-md"
        >
          <div class="text-subtitle2 q-mb-xs">{{ t("calculator.example.verify") }}</div>
          <div
            v-for="line in exampleVerificationLines"
            :key="line"
            class="text-body2 text-grey-8"
          >
            {{ line }}
          </div>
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
        <div
          v-if="breakEvenLink.title"
          class="q-mt-md"
        >
          <div class="text-subtitle2 q-mb-xs">{{ t("calculator.breakEvenLinks.title") }}</div>
          <p class="text-body2 text-grey-7 q-mt-none q-mb-sm">
            {{ t("calculator.breakEvenLinks.description", { platform: calculatorName }) }}
          </p>
          <RouterLink
            :to="breakEvenLink.to"
            class="preset-link text-body2 text-weight-medium"
          >
            {{ breakEvenLink.title }}
          </RouterLink>
        </div>
      </PlatformInfo>
    </template>

    <template #faq>
      <FAQSection
        :title="t('calculator.faqTitle')"
        :items="faqItems"
      />
    </template>

    <section
      v-if="showPresetHubLinks"
      class="programmatic-section"
    >
      <div class="text-h6 q-mb-sm">{{ t("calculator.presetHub.title") }}</div>
      <p class="text-body2 text-grey-7 q-mt-none q-mb-md">
        {{ t("calculator.presetHub.description", { platform: calculatorName }) }}
      </p>
      <div class="preset-link-grid">
        <q-card
          v-for="card in presetLandingCards"
          :key="card.path"
          flat
          bordered
        >
          <q-card-section>
            <RouterLink
              :to="card.path"
              class="preset-link text-subtitle1 text-weight-medium"
            >
              {{ card.title }}
            </RouterLink>
            <p class="text-body2 text-grey-7 q-mt-sm q-mb-none">
              {{ card.description }}
            </p>
          </q-card-section>
        </q-card>
      </div>
    </section>

    <section
      v-else-if="activePreset"
      class="programmatic-section"
    >
      <q-card
        flat
        bordered
        class="q-mb-md"
      >
        <q-card-section>
          <div class="text-h6 q-mb-sm">{{ t("calculator.presetPage.snapshotTitle") }}</div>
          <p class="text-body2 text-grey-7 q-mt-none q-mb-md">
            {{ presetIntroText }}
          </p>
          <div class="preset-badge-row q-mb-sm">
            <q-badge
              v-for="item in presetBreakdownItems"
              :key="item"
              color="primary"
              outline
              class="text-body2"
            >
              {{ item }}
            </q-badge>
          </div>
          <p class="text-body2 text-grey-8 q-mb-sm">
            {{ presetRecommendationText }}
          </p>
          <p class="text-caption text-grey-7 q-mb-none">
            {{ presetNote }}
          </p>
        </q-card-section>
      </q-card>

      <q-card
        v-if="presetScenarioText || presetWhenToUseItems.length || presetAlternativeCards.length"
        flat
        bordered
        class="q-mb-md"
      >
        <q-card-section>
          <div class="text-h6 q-mb-sm">{{ t("calculator.presetPage.fitTitle") }}</div>
          <p
            v-if="presetScenarioText"
            class="text-body2 text-grey-7 q-mt-none q-mb-md"
          >
            {{ presetScenarioText }}
          </p>

          <div
            v-if="presetWhenToUseItems.length"
            class="q-mb-md"
          >
            <div class="text-subtitle2 q-mb-sm">{{ t("calculator.presetPage.whenToUseTitle") }}</div>
            <div class="column q-gutter-sm">
              <div
                v-for="item in presetWhenToUseItems"
                :key="item"
                class="text-body2 text-grey-8"
              >
                {{ item }}
              </div>
            </div>
          </div>

          <div v-if="presetAlternativeCards.length">
            <div class="text-subtitle2 q-mb-sm">{{ t("calculator.presetPage.chooseInsteadTitle") }}</div>
            <div class="column q-gutter-sm">
              <div
                v-for="card in presetAlternativeCards"
                :key="card.path"
                class="text-body2 text-grey-8"
              >
                <RouterLink
                  :to="card.path"
                  class="preset-link text-weight-medium"
                >
                  {{ card.title }}
                </RouterLink>
                <span>{{ `: ${card.reason}` }}</span>
              </div>
            </div>
          </div>
        </q-card-section>
      </q-card>

      <div class="text-h6 q-mb-sm">{{ t("calculator.presetPage.relatedTitle") }}</div>
      <div class="preset-link-grid">
        <q-card
          flat
          bordered
        >
          <q-card-section>
            <RouterLink
              :to="calculatorHubLink.path"
              class="preset-link text-subtitle1 text-weight-medium"
            >
              {{ calculatorHubLink.title }}
            </RouterLink>
            <p class="text-body2 text-grey-7 q-mt-sm q-mb-none">
              {{ calculatorHubLink.description }}
            </p>
          </q-card-section>
        </q-card>
        <q-card
          v-for="card in siblingPresetCards"
          :key="card.path"
          flat
          bordered
        >
          <q-card-section>
            <RouterLink
              :to="card.path"
              class="preset-link text-subtitle1 text-weight-medium"
            >
              {{ card.title }}
            </RouterLink>
            <p class="text-body2 text-grey-7 q-mt-sm q-mb-none">
              {{ card.description }}
            </p>
          </q-card-section>
        </q-card>
      </div>
    </section>
  </ToolLayout>

  <ToolLayout
    v-else
    :title="t('calculator.fallbackTitle')"
  >
    <q-banner
      class="bg-red-1 text-negative"
      rounded
    >
      {{ fallbackMessage }}
    </q-banner>
  </ToolLayout>
</template>

<script setup>
import { computed, ref, watch } from "vue"
import { copyToClipboard, useMeta, useQuasar } from "quasar"
import { RouterLink, useRoute, useRouter } from "vue-router"
import CalculatorForm from "src/components/CalculatorForm.vue"
import CalculationResult from "src/components/CalculationResult.vue"
import ExampleCalculation from "src/components/ExampleCalculation.vue"
import FAQSection from "src/components/FAQSection.vue"
import PlatformInfo from "src/components/PlatformInfo.vue"
import ToolLayout from "src/components/ToolLayout.vue"
import { useBlockingProgress } from "src/composables/useBlockingProgress"
import { useSingleCalculator } from "src/composables/useSingleCalculator"
import { useTargetMarginCalculator } from "src/composables/useTargetMarginCalculator"
import {
  calculators,
  getCalculatorPresetSlug,
  getCalculatorBySlug,
  getCalculatorPresetById,
  resolveCalculatorPreset
} from "src/data/calculators"
import { useI18nText } from "src/i18n"
import { calculateMetrics } from "src/utils/calculatorMath"
import {
  applyPresetToState,
  CUSTOM_PRESET_ID,
  findMatchingPresetId
} from "src/utils/calculatorPresets"
import {
  REQUIRED_BATCH_HEADERS,
  SUPPORTED_BATCH_FILE_ACCEPT,
  analyzeBatchFile,
  analyzeBatchRows,
  buildBatchErrorReportRows,
  createBatchResultFile,
  processBatchRows,
  suggestBatchHeaderMappings
} from "src/utils/batchCsv"
import { buildLocalizedPath } from "src/utils/localeRouting"
import {
  buildAlternateLocaleLinks,
  buildBreadcrumbSchema,
  buildCanonicalUrl,
  buildFaqSchema,
  buildItemListSchema,
  buildSocialMeta,
  buildStructuredDataScript,
  buildWebApplicationSchema
} from "src/utils/seo"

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

const routePresetId = computed(() => String(route.params.preset || ""))
const hasPresetRoute = computed(() => routePresetId.value.length > 0)
const calculator = computed(() => getCalculatorBySlug(platform.value))
const activePreset = computed(() => resolveCalculatorPreset(calculator.value, routePresetId.value))
const calculatorPageAvailable = computed(() => Boolean(calculator.value) && (!hasPresetRoute.value || Boolean(activePreset.value)))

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
const presetLabel = computed(() => (activePreset.value ? getPresetLabel(activePreset.value.id) : ""))
const presetDescription = computed(() => (activePreset.value ? getPresetDescription(activePreset.value.id) : ""))
const presetNote = computed(() => (activePreset.value ? getPresetNote(activePreset.value.id) : ""))

const calculatorMode = ref("single")
const reverseFormState = ref(createInitialReverseFormState())
const reverseOptionalFields = ref(createInitialOptionalFields())
const reverseSubmitted = ref(false)
const batchFile = ref(null)
const batchProcessed = ref(false)
const batchProcessedRows = ref([])
const batchProcessing = ref(false)
const batchPreviewRows = ref([])
const batchPreviewHeaders = ref([])
const batchParsedRows = ref([])
const batchValidationErrors = ref([])
const batchValidationErrorItems = ref([])
const batchOutputFormat = ref("csv")
const batchSourceRows = ref([])
const batchSourceHeaders = ref([])
const batchHeaderMappings = ref({})
const batchAppliedMappings = ref({})
const batchInitialErrors = ref([])

const currencyConfig = computed(() => {
  const isPtBr = locale.value === "pt-BR"
  return {
    locale: isPtBr ? "pt-BR" : "en-US",
    currency: isPtBr ? "BRL" : "USD"
  }
})

const pageTitle = computed(() => {
  if (!calculator.value) {
    return t("calculator.fallbackTitle")
  }

  if (activePreset.value) {
    return t("calculator.presetPage.title", {
      platform: calculatorName.value,
      preset: presetLabel.value
    })
  }

  return calculatorToolName.value || t("calculator.fallbackTitle")
})

const pageDescription = computed(() => {
  if (!calculator.value) {
    return ""
  }

  if (activePreset.value) {
    return t("calculator.presetPage.description", {
      platform: calculatorName.value,
      preset: presetLabel.value,
      presetDescription: presetDescription.value
    })
  }

  return t("calculator.pageDescription", { platform: calculatorName.value })
})

const canonicalCalculatorPath = computed(() => {
  if (!calculator.value) {
    return route.path
  }

  const suffix = activePreset.value ? `/${getCalculatorPresetSlug(calculator.value, activePreset.value.id)}` : ""
  return buildLocalizedPath(locale.value, `/calculators/${calculator.value.slug}${suffix}`)
})
const localizedHomePath = computed(() => buildLocalizedPath(locale.value, "/"))

const alternateCalculatorPaths = computed(() => {
  if (!calculator.value) {
    return {
      en: route.path,
      "pt-BR": route.path
    }
  }

  const suffix = activePreset.value ? `/${getCalculatorPresetSlug(calculator.value, activePreset.value.id)}` : ""

  return {
    en: buildLocalizedPath("en", `/calculators/${calculator.value.slug}${suffix}`),
    "pt-BR": buildLocalizedPath("pt-BR", `/calculators/${calculator.value.slug}${suffix}`)
  }
})

const marketplaceSummary = computed(() => {
  if (!calculator.value) {
    return ""
  }

  if (activePreset.value) {
    return t("calculator.presetPage.summary", {
      platform: calculatorName.value,
      preset: presetLabel.value,
      presetDescription: presetDescription.value
    })
  }

  const value = tm(`calculators.${calculator.value.key}.marketplaceInfo.description`)
  return typeof value === "string" ? value : ""
})

const platformHighlights = computed(() => {
  if (activePreset.value) {
    return buildPresetHighlights(activePreset.value)
  }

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
const fallbackMessage = computed(() => {
  if (calculator.value && hasPresetRoute.value) {
    return t("calculator.unknownPreset", {
      preset: routePresetId.value,
      platform: calculatorName.value
    })
  }

  return t("calculator.unknownPlatform", { platform: platform.value })
})
const batchProcessedCount = computed(() => batchProcessedRows.value.length)
const canDownloadBatchResult = computed(() => batchProcessedRows.value.length > 0)
const batchExpectedList = computed(() => tm("calculator.batch.expectedList") || [])
const batchRowCount = computed(() => batchParsedRows.value.length)
const batchCanRun = computed(() => batchParsedRows.value.length > 0 && batchValidationErrorItems.value.length === 0)
const showBatchPreview = computed(() => batchPreviewRows.value.length > 0 && !$q.screen.lt.sm)
const batchFieldLabels = computed(() => tm("calculator.batch.fieldLabels") || {})
const batchMappingFields = computed(() =>
  REQUIRED_BATCH_HEADERS.filter(
    (field) => !batchSourceHeaders.value.some((header) => String(header || "").trim().toLowerCase() === field)
  )
)
const batchResolvedMappingEntries = computed(() =>
  Object.entries(batchAppliedMappings.value).map(([field, source]) => ({
    field,
    source,
    label: getBatchFieldLabel(field)
  }))
)
const batchErrorReportRows = computed(() =>
  buildBatchErrorReportRows(batchValidationErrorItems.value, batchSourceRows.value).map((row) => ({
    ...row,
    validation_field: row.validation_field ? getBatchFieldLabel(row.validation_field) : "",
    validation_message: formatBatchValidationError({
      code: row.validation_code,
      field: row.validation_field,
      row: row.validation_row || undefined
    })
  }))
)
const canDownloadBatchErrors = computed(() => batchErrorReportRows.value.length > 0)
const calculatorPresets = computed(() => calculator.value?.presets || [])
const presetTotalFeePercent = computed(() => {
  if (!activePreset.value) {
    return 0
  }

  return normalizeNumber(activePreset.value.feePercent) +
    normalizeNumber(activePreset.value.paymentFeePercent) +
    normalizeNumber(activePreset.value.adsFeePercent)
})
const presetBreakdownItems = computed(() => {
  if (!activePreset.value) {
    return []
  }

  const items = [
    t("calculator.presetPage.marketplaceBreakdown", {
      value: formatCompactPercent(activePreset.value.feePercent)
    })
  ]

  if (normalizeNumber(activePreset.value.paymentFeePercent) > 0) {
    items.push(
      t("calculator.presetPage.paymentBreakdown", {
        value: formatCompactPercent(activePreset.value.paymentFeePercent)
      })
    )
  }

  if (normalizeNumber(activePreset.value.adsFeePercent) > 0) {
    items.push(
      t("calculator.presetPage.adsBreakdown", {
        value: formatCompactPercent(activePreset.value.adsFeePercent)
      })
    )
  }

  items.push(
    t("calculator.presetPage.totalBreakdown", {
      value: formatCompactPercent(presetTotalFeePercent.value)
    })
  )

  return items
})
const presetIntroText = computed(() => {
  if (!activePreset.value) {
    return ""
  }

  return t("calculator.presetPage.intro", {
    platform: calculatorName.value,
    preset: presetLabel.value,
    presetDescription: presetDescription.value
  })
})
const presetRecommendationText = computed(() => {
  if (!activePreset.value) {
    return ""
  }

  return t("calculator.presetPage.recommendation", {
    platform: calculatorName.value,
    preset: presetLabel.value,
    totalFee: formatCompactPercent(presetTotalFeePercent.value)
  })
})
const presetContent = computed(() => {
  if (!calculator.value || !activePreset.value) {
    return null
  }

  const value = tm(`calculators.${calculator.value.key}.presetPageContent.${activePreset.value.id}`)
  return value && typeof value === "object" && !Array.isArray(value) ? value : null
})
const presetScenarioText = computed(() =>
  presetContent.value && typeof presetContent.value.scenario === "string"
    ? presetContent.value.scenario
    : ""
)
const presetWhenToUseItems = computed(() =>
  Array.isArray(presetContent.value?.whenToUse)
    ? presetContent.value.whenToUse.filter((item) => typeof item === "string" && item.length > 0)
    : []
)
const presetAlternativeCards = computed(() => {
  if (!calculator.value || !Array.isArray(presetContent.value?.chooseInstead)) {
    return []
  }

  return presetContent.value.chooseInstead
    .map((item) => {
      if (!item || typeof item !== "object") {
        return null
      }

      const presetId = typeof item.preset === "string" ? item.preset : ""
      const reason = typeof item.reason === "string" ? item.reason : ""
      const preset = getCalculatorPresetById(calculator.value, presetId)

      if (!preset || !reason) {
        return null
      }

      return {
        title: getPresetPageTitle(preset.id),
        path: buildPresetPagePath(preset.id),
        reason
      }
    })
    .filter(Boolean)
})
const presetExtraFaqItems = computed(() => {
  if (!Array.isArray(presetContent.value?.faq)) {
    return []
  }

  return presetContent.value.faq
    .map((item) => {
      if (!item || typeof item !== "object") {
        return null
      }

      const question = typeof item.question === "string" ? item.question : ""
      const answer = typeof item.answer === "string" ? item.answer : ""

      return question && answer ? { question, answer } : null
    })
    .filter(Boolean)
})
const calculatorPresetOptions = computed(() => [
  { label: t("calculator.preset.custom"), value: CUSTOM_PRESET_ID, disable: true },
  ...calculatorPresets.value.map((preset) => ({
    label: getPresetLabel(preset.id),
    value: preset.id
  }))
])
const activeSinglePresetId = computed(() =>
  findMatchingPresetId(calculatorPresets.value, formState.value, optionalFields.value)
)
const activeTargetMarginPresetId = computed(() =>
  findMatchingPresetId(calculatorPresets.value, targetMarginFormState.value, targetMarginOptionalFields.value)
)
const activeReversePresetId = computed(() =>
  findMatchingPresetId(calculatorPresets.value, reverseFormState.value, reverseOptionalFields.value)
)
const activeSinglePresetDescription = computed(() => getPresetDescription(activeSinglePresetId.value))
const activeSinglePresetNote = computed(() => getPresetNote(activeSinglePresetId.value))
const activeTargetMarginPresetDescription = computed(() => getPresetDescription(activeTargetMarginPresetId.value))
const activeTargetMarginPresetNote = computed(() => getPresetNote(activeTargetMarginPresetId.value))
const activeReversePresetDescription = computed(() => getPresetDescription(activeReversePresetId.value))
const activeReversePresetNote = computed(() => getPresetNote(activeReversePresetId.value))
const presetLandingCards = computed(() =>
  calculatorPresets.value.map((preset) => ({
    id: preset.id,
    title: getPresetPageTitle(preset.id),
    description: getPresetPageDescription(preset.id),
    path: buildPresetPagePath(preset.id)
  }))
)
const showPresetHubLinks = computed(() => calculatorPageAvailable.value && !activePreset.value && presetLandingCards.value.length > 0)
const siblingPresetCards = computed(() =>
  presetLandingCards.value.filter((card) => card.id !== activePreset.value?.id)
)
const calculatorHubLink = computed(() => ({
  title: calculatorToolName.value,
  description: calculator.value ? t(`calculators.${calculator.value.key}.summary`) : "",
  path: calculator.value ? buildLocalizedPath(locale.value, `/calculators/${calculator.value.slug}`) : localizedHomePath.value
}))
const singlePresetSelection = computed({
  get: () => activeSinglePresetId.value,
  set: (presetId) => selectSinglePreset(presetId)
})
const targetMarginPresetSelection = computed({
  get: () => activeTargetMarginPresetId.value,
  set: (presetId) => selectTargetMarginPreset(presetId)
})
const reversePresetSelection = computed({
  get: () => activeReversePresetId.value,
  set: (presetId) => selectReversePreset(presetId)
})
const reverseInputs = computed(() => ({
  salePrice: normalizeNumber(reverseFormState.value.salePrice),
  productCost: normalizeNumber(reverseFormState.value.productCost),
  shipping: reverseOptionalFields.value.shipping ? normalizeNumber(reverseFormState.value.shipping) : 0,
  feePercent: normalizeNumber(reverseFormState.value.feePercent),
  paymentFeePercent: reverseOptionalFields.value.paymentFee
    ? normalizeNumber(reverseFormState.value.paymentFeePercent)
    : 0,
  adsFeePercent: reverseOptionalFields.value.adsFee ? normalizeNumber(reverseFormState.value.adsFeePercent) : 0
}))
const reverseShowShippingResult = computed(
  () => reverseOptionalFields.value.shipping || reverseInputs.value.shipping > 0
)
const reverseShowPaymentFeeResult = computed(
  () => reverseOptionalFields.value.paymentFee || reverseInputs.value.paymentFeePercent > 0
)
const reverseShowAdsFeeResult = computed(
  () => reverseOptionalFields.value.adsFee || reverseInputs.value.adsFeePercent > 0
)
const reverseTotalFeePercent = computed(
  () =>
    reverseInputs.value.feePercent +
    reverseInputs.value.paymentFeePercent +
    reverseInputs.value.adsFeePercent
)
const reverseMarketplaceFeeValue = computed(
  () => reverseInputs.value.salePrice * (reverseInputs.value.feePercent / 100)
)
const reversePaymentFeeValue = computed(
  () => reverseInputs.value.salePrice * (reverseInputs.value.paymentFeePercent / 100)
)
const reverseAdsFeeValue = computed(
  () => reverseInputs.value.salePrice * (reverseInputs.value.adsFeePercent / 100)
)
const reverseTotalFeesValue = computed(
  () => reverseMarketplaceFeeValue.value + reversePaymentFeeValue.value + reverseAdsFeeValue.value
)
const reverseProfitValue = computed(
  () =>
    reverseInputs.value.salePrice -
    reverseTotalFeesValue.value -
    reverseInputs.value.productCost -
    reverseInputs.value.shipping
)
const reverseProfitMargin = computed(() => {
  if (reverseInputs.value.salePrice <= 0) {
    return 0
  }

  return (reverseProfitValue.value / reverseInputs.value.salePrice) * 100
})
const reverseResultRows = computed(() => {
  if (!reverseSubmitted.value || reverseInputs.value.salePrice <= 0) {
    return []
  }

  return [
    { key: "reverse-fees-heading", kind: "heading", label: t("calculator.result.fees") },
    {
      label: t("calculator.result.marketplace"),
      value: formatCurrency(reverseMarketplaceFeeValue.value),
      tone: "neutral"
    },
    ...(reverseShowPaymentFeeResult.value
      ? [{ label: t("calculator.result.payment"), value: formatCurrency(reversePaymentFeeValue.value), tone: "neutral" }]
      : []),
    ...(reverseShowAdsFeeResult.value
      ? [{ label: t("calculator.result.ads"), value: formatCurrency(reverseAdsFeeValue.value), tone: "neutral" }]
      : []),
    { key: "reverse-fees-divider", kind: "divider" },
    {
      label: t("calculator.result.totalFees"),
      value: formatCurrency(reverseTotalFeesValue.value),
      tone: "danger"
    },
    { key: "reverse-summary-divider", kind: "divider" },
    {
      label: t("calculator.reverse.netProfit"),
      value: formatCurrency(reverseProfitValue.value),
      tone: getToneFromSign(reverseProfitValue.value),
      featured: true
    },
    {
      label: t("calculator.result.profitMargin"),
      value: formatPercent(reverseProfitMargin.value),
      tone: getToneFromSign(reverseProfitMargin.value)
    }
  ]
})
const reverseShareQuery = computed(() => ({
  mode: "reverse",
  price: String(reverseInputs.value.salePrice),
  cost: String(reverseInputs.value.productCost),
  ...(reverseShowShippingResult.value ? { ship: String(reverseInputs.value.shipping) } : {}),
  fee: String(reverseInputs.value.feePercent),
  ...(reverseShowPaymentFeeResult.value ? { pfee: String(reverseInputs.value.paymentFeePercent) } : {}),
  ...(reverseShowAdsFeeResult.value ? { afee: String(reverseInputs.value.adsFeePercent) } : {})
}))
const reverseShareHref = computed(() =>
  router.resolve({
    path: canonicalCalculatorPath.value,
    query: reverseShareQuery.value
  }).href
)
const reverseShareLink = computed(() => {
  if (typeof window === "undefined") {
    return reverseShareHref.value
  }

  return `${window.location.origin}${reverseShareHref.value}`
})
const reverseCanShareResult = computed(() => reverseResultRows.value.length > 0)
const presetExampleConfig = computed(() => {
  if (!calculator.value || !activePreset.value) {
    return null
  }

  const base = calculator.value.seoExample || {}
  const productCost = normalizeNumber(base.productCost)
  const shipping = normalizeNumber(base.shipping)
  const desiredProfit = normalizeNumber(base.desiredProfit)
  const feePercent = normalizeNumber(activePreset.value.feePercent)
  const paymentFeePercent = normalizeNumber(activePreset.value.paymentFeePercent)
  const adsFeePercent = normalizeNumber(activePreset.value.adsFeePercent)
  const metrics = calculateMetrics({
    cost: productCost,
    shipping,
    desiredProfit,
    feePercent,
    paymentFeePercent,
    adsFeePercent
  })

  return {
    productCost,
    shipping,
    desiredProfit,
    feePercent,
    paymentFeePercent,
    adsFeePercent,
    metrics
  }
})
const reverseExampleMetrics = computed(() => {
  const salePrice = 150
  const productCost = 80
  const shipping = 10
  const marketplaceFeePercent = 14
  const paymentFeePercent = 4
  const adsFeePercent = 8
  const totalFeePercent = marketplaceFeePercent + paymentFeePercent + adsFeePercent
  const totalFeesValue = salePrice * (totalFeePercent / 100)
  const netProfit = salePrice - totalFeesValue - productCost - shipping
  const margin = salePrice > 0 ? (netProfit / salePrice) * 100 : 0

  return { totalFeesValue, netProfit, margin }
})
const activeExampleScenario = computed(() => {
  if (calculatorMode.value === "batch") {
    return t("calculator.exampleModes.batch.scenario")
  }
  if (calculatorMode.value === "target-margin") {
    return targetMarginExampleScenario.value
  }
  if (calculatorMode.value === "reverse") {
    return t("calculator.exampleModes.reverse.scenario")
  }

  if (presetExampleConfig.value) {
    return t("calculator.presetPage.exampleScenario", {
      platform: calculatorName.value,
      preset: presetLabel.value,
      productCost: formatCompactNumber(presetExampleConfig.value.productCost),
      shipping: formatCompactNumber(presetExampleConfig.value.shipping),
      desiredProfit: formatCompactNumber(presetExampleConfig.value.desiredProfit)
    })
  }

  return exampleScenario.value
})
const activeExampleInputs = computed(() => {
  if (calculatorMode.value === "batch") {
    return tm("calculator.exampleModes.batch.inputs") || []
  }
  if (calculatorMode.value === "target-margin") {
    return targetMarginExampleInputs.value
  }
  if (calculatorMode.value === "reverse") {
    return tm("calculator.exampleModes.reverse.inputs") || []
  }

  if (presetExampleConfig.value) {
    return buildPresetExampleInputs(presetExampleConfig.value)
  }

  return exampleInputs.value
})
const activeExampleResult = computed(() => {
  if (calculatorMode.value === "batch") {
    return t("calculator.exampleModes.batch.result")
  }
  if (calculatorMode.value === "target-margin") {
    return targetMarginExampleResult.value
  }
  if (calculatorMode.value === "reverse") {
    return [
      `${t("calculator.reverse.netProfit")}: ${formatCurrency(reverseExampleMetrics.value.netProfit)}`,
      `${t("calculator.result.profitMargin")}: ${formatPercent(reverseExampleMetrics.value.margin)}`,
      `${t("calculator.result.totalFees")}: ${formatCurrency(reverseExampleMetrics.value.totalFeesValue)}`
    ].join(" | ")
  }

  if (presetExampleConfig.value) {
    return [
      `${t("calculator.result.recommendedPrice")}: ${formatCurrency(presetExampleConfig.value.metrics.recommendedPrice)}`,
      `${t("calculator.result.profitMargin")}: ${formatPercent(presetExampleConfig.value.metrics.profitMargin)}`,
      `${t("calculator.result.totalFees")}: ${formatCurrency(buildTotalFeeValue(presetExampleConfig.value.metrics))}`
    ].join(" | ")
  }

  return exampleResult.value
})
const exampleComputationLines = computed(() => {
  if (!presetExampleConfig.value) {
    return [
      t("calculator.example.line1"),
      t("calculator.example.line2"),
      t("calculator.example.line3")
    ]
  }

  const { productCost, shipping, desiredProfit, feePercent, paymentFeePercent, adsFeePercent, metrics } = presetExampleConfig.value
  const totalFeePercent = feePercent + paymentFeePercent + adsFeePercent
  const numerator = productCost + shipping + desiredProfit
  const denominator = 1 - (totalFeePercent / 100)

  return [
    t("calculator.presetPage.exampleLine1", {
      productCost: formatCompactNumber(productCost),
      shipping: formatCompactNumber(shipping),
      desiredProfit: formatCompactNumber(desiredProfit),
      totalFee: formatCompactPercent(totalFeePercent)
    }),
    t("calculator.presetPage.exampleLine2", {
      numerator: formatCompactNumber(numerator),
      denominator: denominator.toFixed(3)
    }),
    t("calculator.presetPage.exampleLine3", {
      recommendedPrice: formatCompactNumber(metrics.recommendedPrice)
    })
  ]
})
const exampleVerificationLines = computed(() => {
  if (!presetExampleConfig.value) {
    return [
      t("calculator.example.feeLine"),
      t("calculator.example.profitLine")
    ]
  }

  const { productCost, shipping, desiredProfit, metrics } = presetExampleConfig.value

  return [
    t("calculator.presetPage.feeLine", {
      totalFees: formatCompactNumber(buildTotalFeeValue(metrics))
    }),
    t("calculator.presetPage.profitLine", {
      recommendedPrice: formatCompactNumber(metrics.recommendedPrice),
      totalFees: formatCompactNumber(buildTotalFeeValue(metrics)),
      productCost: formatCompactNumber(productCost),
      shipping: formatCompactNumber(shipping),
      desiredProfit: formatCompactNumber(desiredProfit)
    })
  ]
})
const reverseResultSummaryText = computed(() => {
  if (!reverseCanShareResult.value) {
    return ""
  }

  return [
    t("calculator.reverse.shareSummary.title", { platform: calculatorName.value || t("calculator.fallbackTitle") }),
    "",
    t("calculator.reverse.shareSummary.salePrice", { value: formatCurrency(reverseInputs.value.salePrice) }),
    t("calculator.reverse.shareSummary.profit", { value: formatCurrency(reverseProfitValue.value) }),
    t("calculator.reverse.shareSummary.margin", { value: formatPercent(reverseProfitMargin.value) }),
    t("calculator.reverse.shareSummary.totalFees", { value: formatCurrency(reverseTotalFeesValue.value) }),
    t("calculator.reverse.shareSummary.marketplaceFee", { value: `${reverseInputs.value.feePercent.toFixed(2)}%` }),
    ...(reverseShowPaymentFeeResult.value
      ? [
          t("calculator.reverse.shareSummary.paymentFee", {
            value: `${reverseInputs.value.paymentFeePercent.toFixed(2)}%`
          })
        ]
      : []),
    ...(reverseShowAdsFeeResult.value
      ? [t("calculator.reverse.shareSummary.adsFee", { value: `${reverseInputs.value.adsFeePercent.toFixed(2)}%` })]
      : []),
    ...(reverseShowShippingResult.value
      ? [t("calculator.reverse.shareSummary.shipping", { value: formatCurrency(reverseInputs.value.shipping) })]
      : []),
    t("calculator.reverse.shareSummary.cost", { value: formatCurrency(reverseInputs.value.productCost) }),
    "",
    t("calculator.reverse.shareSummary.link", { value: reverseShareLink.value })
  ].join("\n")
})
const {
  formState,
  optionalFields,
  resultRows,
  isBreakEvenTarget,
  canShareResult,
  handleSubmit,
  activateBreakEvenTarget,
  copyShareLink,
  copyResultSummary,
  applySharedQueryState,
  resetSingleCalculatorState,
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
  sharePath: canonicalCalculatorPath,
  notify: $q.notify
})
const {
  formState: targetMarginFormState,
  optionalFields: targetMarginOptionalFields,
  resultRows: targetMarginResultRows,
  canShareResult: targetMarginCanShareResult,
  handleSubmit: handleTargetMarginSubmit,
  copyShareLink: copyTargetMarginShareLink,
  copyResultSummary: copyTargetMarginResultSummary,
  applySharedQueryState: applyTargetMarginSharedQueryState,
  resetTargetMarginCalculatorState,
  exampleScenario: targetMarginExampleScenario,
  exampleInputs: targetMarginExampleInputs,
  exampleResult: targetMarginExampleResult
} = useTargetMarginCalculator({
  t,
  tm,
  locale,
  calculator,
  platform,
  calculatorName,
  route,
  router,
  sharePath: canonicalCalculatorPath,
  notify: $q.notify
})
const singleFormDescription = computed(() =>
  isBreakEvenTarget.value ? t("calculator.form.breakEvenDescription") : t("calculator.form.description")
)
const targetMarginFormDescription = computed(() => t("calculator.targetMargin.description"))
const isDarkMode = computed(() => $q.dark.isActive)
const singleResultDescription = computed(() =>
  isBreakEvenTarget.value ? t("calculator.result.breakEvenDescription") : t("calculator.result.description")
)
const targetMarginResultDescription = computed(() => t("calculator.targetMargin.resultDescription"))

const faqItems = computed(() => {
  if (activePreset.value) {
    return [
      {
        question: t("calculator.presetPage.faqIncludedQuestion", {
          platform: calculatorName.value,
          preset: presetLabel.value
        }),
        answer: t("calculator.presetPage.faqIncludedAnswer", {
          platform: calculatorName.value,
          preset: presetLabel.value,
          breakdown: presetBreakdownItems.value.join(", "),
          note: presetNote.value
        })
      },
      {
        question: t("calculator.presetPage.faqUseQuestion", {
          platform: calculatorName.value,
          preset: presetLabel.value
        }),
        answer: presetRecommendationText.value
      },
      ...presetExtraFaqItems.value,
      {
        question: t("calculator.presetPage.faqAdjustQuestion"),
        answer: t("calculator.presetPage.faqAdjustAnswer")
      },
      {
        question: t("calculator.faq.targetMarginQuestion"),
        answer: t("calculator.faq.targetMarginAnswer")
      },
      {
        question: t("calculator.faq.breakEvenQuestion", {
          platform: calculatorName.value || t("calculator.fallbackTitle")
        }),
        answer: t("calculator.faq.breakEvenAnswer", {
          platform: calculatorName.value || t("calculator.fallbackTitle")
        })
      }
    ]
  }

  return [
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
    },
    {
      question: t("calculator.faq.targetMarginQuestion"),
      answer: t("calculator.faq.targetMarginAnswer")
    },
    {
      question: t("calculator.faq.breakEvenQuestion", {
        platform: calculatorName.value || t("calculator.fallbackTitle")
      }),
      answer: t("calculator.faq.breakEvenAnswer", {
        platform: calculatorName.value || t("calculator.fallbackTitle")
      })
    }
  ]
})

const faqSchema = computed(() => buildFaqSchema(faqItems.value))
const breadcrumbSchema = computed(() =>
  buildBreadcrumbSchema([
    {
      name: "PriceZ",
      path: localizedHomePath.value
    },
    ...(calculator.value
      ? [{
          name: calculatorToolName.value,
          path: buildLocalizedPath(locale.value, `/calculators/${calculator.value.slug}`)
        }]
      : []),
    {
      name: pageTitle.value,
      path: canonicalCalculatorPath.value
    }
  ])
)
const presetListSchema = computed(() => {
  const items = (activePreset.value ? siblingPresetCards.value : presetLandingCards.value).map((card) => ({
    name: card.title,
    description: card.description,
    path: card.path
  }))

  return buildItemListSchema(items)
})
const calculatorAppSchema = computed(() =>
  buildWebApplicationSchema({
    name: calculatorPageAvailable.value ? `${pageTitle.value} | PriceZ` : t("calculator.meta.fallbackTitle"),
    description: pageDescription.value || t("calculator.meta.fallbackDescription"),
    path: canonicalCalculatorPath.value,
    inLanguage: locale.value,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Marketplace pricing calculator",
    featureList: platformHighlights.value,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: currencyConfig.value.currency
    }
  })
)

useMeta(() => ({
  title: calculatorPageAvailable.value ? `${pageTitle.value} | PriceZ` : t("calculator.meta.fallbackTitle"),
  meta: {
    description: {
      name: "description",
      content: pageDescription.value || t("calculator.meta.fallbackDescription")
    },
    robots: {
      name: "robots",
      content: calculatorPageAvailable.value ? "index,follow" : "noindex,follow"
    },
    ...buildSocialMeta({
      title: calculatorPageAvailable.value ? `${pageTitle.value} | PriceZ` : t("calculator.meta.fallbackTitle"),
      description: pageDescription.value || t("calculator.meta.fallbackDescription"),
      path: canonicalCalculatorPath.value,
      locale: locale.value
    })
  },
  link: {
    canonical: {
      rel: "canonical",
      href: buildCanonicalUrl(canonicalCalculatorPath.value)
    },
    ...buildAlternateLocaleLinks(alternateCalculatorPaths.value)
  },
  script: {
    calculatorAppSchema: buildStructuredDataScript("calculator-app-schema", calculatorAppSchema.value),
    breadcrumbSchema: buildStructuredDataScript("calculator-breadcrumb-schema", breadcrumbSchema.value),
    faqSchema: buildStructuredDataScript("calculator-faq-schema", faqSchema.value),
    ...(presetLandingCards.value.length
      ? {
          presetListSchema: buildStructuredDataScript("calculator-preset-list-schema", presetListSchema.value)
        }
      : {})
  }
}))

watch(
  () => route.fullPath,
  () => {
    syncStateFromRoute()
  },
  { immediate: true }
)

watch(batchFile, () => {
  void validateBatchFile()
})

watch(
  batchHeaderMappings,
  () => {
    updateBatchAnalysis()
  },
  { deep: true }
)

function syncStateFromRoute () {
  if (normalizePresetRouteIfNeeded()) {
    return
  }

  calculatorMode.value = "single"
  syncSingleStateFromRoute()
  syncTargetMarginStateFromRoute()
  syncReverseStateFromRoute()
}

function normalizePresetRouteIfNeeded () {
  if (!hasPresetRoute.value || !calculator.value || !activePreset.value) {
    return false
  }

  const canonicalPresetSlug = getCalculatorPresetSlug(calculator.value, activePreset.value.id)
  if (!canonicalPresetSlug || routePresetId.value === canonicalPresetSlug) {
    return false
  }

  void router.replace({
    path: buildLocalizedPath(locale.value, `/calculators/${calculator.value.slug}/${canonicalPresetSlug}`),
    query: route.query,
    hash: route.hash
  })

  return true
}

function syncSingleStateFromRoute () {
  resetSingleCalculatorState()

  if (!calculatorPageAvailable.value) {
    return
  }

  if (activePreset.value) {
    selectSinglePreset(activePreset.value.id)
  }

  if (hasSingleSharedQuery()) {
    applySharedQueryState()
    return
  }

  if (activePreset.value) {
    return
  }

  restoreStoredPreset("single")
}

function syncReverseStateFromRoute () {
  resetReverseState()

  if (!calculatorPageAvailable.value) {
    return
  }

  if (hasReverseSharedQuery()) {
    applyReverseQueryState()
    return
  }

  if (activePreset.value) {
    selectReversePreset(activePreset.value.id)
    return
  }

  restoreStoredPreset("reverse")
}

function syncTargetMarginStateFromRoute () {
  resetTargetMarginState()

  if (!calculatorPageAvailable.value) {
    return
  }

  if (activePreset.value) {
    selectTargetMarginPreset(activePreset.value.id)
  }

  if (hasTargetMarginSharedQuery()) {
    applyTargetMarginSharedQueryState()
    calculatorMode.value = "target-margin"
    return
  }

  if (activePreset.value) {
    return
  }

  restoreStoredPreset("target-margin")
}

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

function handleReverseSubmit () {
  const requiredFields = [
    { value: reverseFormState.value.salePrice, label: t("calculator.reverse.salePrice") },
    { value: reverseFormState.value.productCost, label: t("calculator.form.productCost") },
    { value: reverseFormState.value.feePercent, label: t("calculator.form.marketplaceFee") },
    ...(reverseOptionalFields.value.shipping
      ? [{ value: reverseFormState.value.shipping, label: t("calculator.form.shipping") }]
      : []),
    ...(reverseOptionalFields.value.paymentFee
      ? [{ value: reverseFormState.value.paymentFeePercent, label: t("calculator.form.paymentFee") }]
      : []),
    ...(reverseOptionalFields.value.adsFee
      ? [{ value: reverseFormState.value.adsFeePercent, label: t("calculator.form.adsFee") }]
      : [])
  ]

  const missingField = requiredFields.find(({ value }) => isBlank(value))
  if (missingField) {
    reverseSubmitted.value = false
    $q.notify({
      type: "negative",
      message: t("calculator.notify.requiredField", { field: missingField.label })
    })
    return
  }

  const allFields = [
    { value: reverseFormState.value.salePrice, label: t("calculator.reverse.salePrice") },
    { value: reverseFormState.value.productCost, label: t("calculator.form.productCost") },
    { value: reverseFormState.value.feePercent, label: t("calculator.form.marketplaceFee") },
    ...(reverseOptionalFields.value.shipping
      ? [{ value: reverseFormState.value.shipping, label: t("calculator.form.shipping") }]
      : []),
    ...(reverseOptionalFields.value.paymentFee
      ? [{ value: reverseFormState.value.paymentFeePercent, label: t("calculator.form.paymentFee") }]
      : []),
    ...(reverseOptionalFields.value.adsFee
      ? [{ value: reverseFormState.value.adsFeePercent, label: t("calculator.form.adsFee") }]
      : [])
  ]

  const invalidField = allFields.find(({ value }) => !isBlank(value) && !isValidNonNegativeNumber(value))
  if (invalidField) {
    reverseSubmitted.value = false
    $q.notify({
      type: "negative",
      message: t("calculator.notify.invalidNumberField", { field: invalidField.label })
    })
    return
  }

  if (reverseTotalFeePercent.value >= 100) {
    reverseSubmitted.value = false
    $q.notify({
      type: "negative",
      message: t("calculator.notify.totalFeeTooHigh")
    })
    return
  }

  if (reverseInputs.value.salePrice <= 0) {
    reverseSubmitted.value = false
    $q.notify({
      type: "negative",
      message: t("calculator.reverse.salePricePositive")
    })
    return
  }

  reverseSubmitted.value = true
  $q.notify({
    type: "positive",
    message: t("calculator.notify.done")
  })
}

function selectSinglePreset (presetId) {
  if (presetId === CUSTOM_PRESET_ID) {
    clearStoredPreset("single")
    return
  }

  const preset = calculatorPresets.value.find((item) => item.id === presetId)
  if (!preset) {
    return
  }

  const nextState = applyPresetToState(formState.value, optionalFields.value, preset)
  formState.value = nextState.formState
  optionalFields.value = nextState.optionalFields
  persistPreset("single", presetId)
}

function selectTargetMarginPreset (presetId) {
  if (presetId === CUSTOM_PRESET_ID) {
    clearStoredPreset("target-margin")
    return
  }

  const preset = calculatorPresets.value.find((item) => item.id === presetId)
  if (!preset) {
    return
  }

  const nextState = applyPresetToState(targetMarginFormState.value, targetMarginOptionalFields.value, preset)
  targetMarginFormState.value = {
    ...nextState.formState,
    targetMargin: targetMarginFormState.value.targetMargin
  }
  targetMarginOptionalFields.value = nextState.optionalFields
  persistPreset("target-margin", presetId)
}

function selectReversePreset (presetId) {
  if (presetId === CUSTOM_PRESET_ID) {
    clearStoredPreset("reverse")
    return
  }

  const preset = calculatorPresets.value.find((item) => item.id === presetId)
  if (!preset) {
    return
  }

  const nextState = applyPresetToState(reverseFormState.value, reverseOptionalFields.value, preset)
  reverseFormState.value = nextState.formState
  reverseOptionalFields.value = nextState.optionalFields
  persistPreset("reverse", presetId)
}

async function copyReverseShareLink () {
  try {
    await copyToClipboard(reverseShareLink.value)
    $q.notify({
      type: "positive",
      message: t("calculator.notify.linkCopied")
    })
  } catch {
    $q.notify({
      type: "negative",
      message: t("calculator.notify.shareFailed")
    })
  }
}

async function copyReverseResultSummary () {
  try {
    await copyToClipboard(reverseResultSummaryText.value)
    $q.notify({
      type: "positive",
      message: t("calculator.notify.resultCopied")
    })
  } catch {
    $q.notify({
      type: "negative",
      message: t("calculator.notify.resultFailed")
    })
  }
}

async function validateBatchFile () {
  const file = extractFile(batchFile.value)
  batchProcessedRows.value = []
  batchProcessed.value = false
  batchSourceRows.value = []
  batchSourceHeaders.value = []
  batchParsedRows.value = []
  batchPreviewRows.value = []
  batchPreviewHeaders.value = []
  batchValidationErrors.value = []
  batchValidationErrorItems.value = []
  batchOutputFormat.value = "csv"
  batchHeaderMappings.value = {}
  batchAppliedMappings.value = {}
  batchInitialErrors.value = []

  if (!file) {
    return
  }

  try {
    const analysis = await analyzeBatchFile(file, { previewLimit: 5, maxErrors: 20 })

    batchOutputFormat.value = analysis.format || "csv"
    batchSourceRows.value = analysis.rows
    batchSourceHeaders.value = analysis.sourceHeaders || analysis.headers
    batchInitialErrors.value = analysis.rows.length ? [] : analysis.errors
    batchHeaderMappings.value = suggestBatchHeaderMappings(batchSourceHeaders.value)
    updateBatchAnalysis()
  } catch {
    batchValidationErrorItems.value = [{ code: "invalid_file" }]
    batchValidationErrors.value = [t("calculator.batch.invalidCsv")]
  }
}

function downloadBatchResult () {
  if (!canDownloadBatchResult.value) {
    return
  }

  const { blob, extension } = createBatchResultFile(batchProcessedRows.value, batchOutputFormat.value)
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = `${calculator.value?.slug || "calculator"}-batch-result.${extension}`
  link.click()
  URL.revokeObjectURL(url)

  batchFile.value = null
  batchProcessedRows.value = []
  batchProcessed.value = false
  batchSourceRows.value = []
  batchSourceHeaders.value = []
  batchParsedRows.value = []
  batchPreviewRows.value = []
  batchPreviewHeaders.value = []
  batchValidationErrors.value = []
  batchValidationErrorItems.value = []
  batchHeaderMappings.value = {}
  batchAppliedMappings.value = {}
  batchInitialErrors.value = []
}

function downloadBatchErrors () {
  if (!canDownloadBatchErrors.value) {
    return
  }

  const { blob, extension } = createBatchResultFile(batchErrorReportRows.value, batchOutputFormat.value)
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = `${calculator.value?.slug || "calculator"}-batch-errors.${extension}`
  link.click()
  URL.revokeObjectURL(url)
}

function restoreStoredPreset (mode) {
  const storedPresetId = readStoredPreset(mode)
  if (!storedPresetId) {
    return
  }

  if (mode === "single") {
    selectSinglePreset(storedPresetId)
    return
  }

  if (mode === "target-margin") {
    selectTargetMarginPreset(storedPresetId)
    return
  }

  selectReversePreset(storedPresetId)
}

function resetReverseState () {
  reverseFormState.value = createInitialReverseFormState()
  reverseOptionalFields.value = createInitialOptionalFields()
  reverseSubmitted.value = false
}

function resetTargetMarginState () {
  resetTargetMarginCalculatorState()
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

function hasSingleSharedQuery () {
  const mode = String(route.query.mode || "").toLowerCase()
  if (mode && mode !== "single") {
    return false
  }

  return ["cost", "profit", "fee", "ship", "shipping", "pfee", "paymentFee", "afee", "adsFee"]
    .some((key) => Object.prototype.hasOwnProperty.call(route.query, key))
}

function hasReverseSharedQuery () {
  return String(route.query.mode || "").toLowerCase() === "reverse"
}

function hasTargetMarginSharedQuery () {
  return String(route.query.mode || "").toLowerCase() === "target-margin"
}

const breakEvenLink = computed(() => {
  if (!calculator.value) {
    return {
      title: "",
      to: localizedHomePath.value
    }
  }

  return {
    title: activePreset.value
      ? t("calculator.breakEvenLinks.openPreset", {
          platform: calculatorName.value,
          preset: presetLabel.value
        })
      : t("calculator.breakEvenLinks.openPlatform", {
          platform: calculatorName.value
        }),
    to: {
      path: canonicalCalculatorPath.value,
      query: {
        profit: "0"
      }
    }
  }
})

function buildPresetPagePath (presetId, targetLocale = locale.value) {
  if (!calculator.value) {
    return localizedHomePath.value
  }

  return buildLocalizedPath(targetLocale, `/calculators/${calculator.value.slug}/${getCalculatorPresetSlug(calculator.value, presetId)}`)
}

function getPresetPageTitle (presetId) {
  return t("calculator.presetPage.title", {
    platform: calculatorName.value,
    preset: getPresetLabel(presetId)
  })
}

function getPresetPageDescription (presetId) {
  if (!getCalculatorPresetById(calculator.value, presetId)) {
    return ""
  }

  return t("calculator.presetPage.description", {
    platform: calculatorName.value,
    preset: getPresetLabel(presetId),
    presetDescription: getPresetDescription(presetId)
  })
}

function getPresetLabel (presetId) {
  if (!calculator.value) {
    return presetId
  }

  return t(`calculators.${calculator.value.key}.presets.${presetId}`)
}

function getPresetDescription (presetId) {
  if (!calculator.value || presetId === CUSTOM_PRESET_ID) {
    return t("calculator.preset.customDescription")
  }

  const value = tm(`calculators.${calculator.value.key}.presetDescriptions.${presetId}`)
  return typeof value === "string" ? value : ""
}

function getPresetNote (presetId) {
  if (!calculator.value || presetId === CUSTOM_PRESET_ID) {
    return t("calculator.preset.customNote")
  }

  const value = tm(`calculators.${calculator.value.key}.presetNotes.${presetId}`)
  return typeof value === "string" ? value : t("calculator.preset.defaultNote")
}

function getPresetStorageKey (mode) {
  if (!calculator.value) {
    return ""
  }

  return `pricez-preset:${calculator.value.slug}:${mode}`
}

function readStoredPreset (mode) {
  if (typeof window === "undefined") {
    return ""
  }

  const key = getPresetStorageKey(mode)
  return key ? window.localStorage.getItem(key) || "" : ""
}

function persistPreset (mode, presetId) {
  if (typeof window === "undefined") {
    return
  }

  const key = getPresetStorageKey(mode)
  if (!key) {
    return
  }

  window.localStorage.setItem(key, presetId)
}

function clearStoredPreset (mode) {
  if (typeof window === "undefined") {
    return
  }

  const key = getPresetStorageKey(mode)
  if (!key) {
    return
  }

  window.localStorage.removeItem(key)
}

function buildPresetHighlights (preset) {
  return [
    t("calculator.presetPage.marketplaceHighlight", {
      value: formatCompactPercent(preset.feePercent)
    }),
    ...(normalizeNumber(preset.paymentFeePercent) > 0
      ? [t("calculator.presetPage.paymentHighlight", { value: formatCompactPercent(preset.paymentFeePercent) })]
      : []),
    ...(normalizeNumber(preset.adsFeePercent) > 0
      ? [t("calculator.presetPage.adsHighlight", { value: formatCompactPercent(preset.adsFeePercent) })]
      : []),
    t("calculator.presetPage.totalHighlight", {
      value: formatCompactPercent(
        normalizeNumber(preset.feePercent) +
        normalizeNumber(preset.paymentFeePercent) +
        normalizeNumber(preset.adsFeePercent)
      )
    }),
    presetDescription.value
  ].filter(Boolean)
}

function buildPresetExampleInputs (config) {
  return [
    `product_cost = ${formatCompactNumber(config.productCost)}`,
    `shipping = ${formatCompactNumber(config.shipping)}`,
    `desired_profit = ${formatCompactNumber(config.desiredProfit)}`,
    `marketplace_fee_percent = ${formatCompactNumber(config.feePercent)}`,
    ...(config.paymentFeePercent > 0
      ? [`payment_fee_percent = ${formatCompactNumber(config.paymentFeePercent)}`]
      : []),
    ...(config.adsFeePercent > 0
      ? [`ads_fee_percent = ${formatCompactNumber(config.adsFeePercent)}`]
      : [])
  ]
}

function buildTotalFeeValue (metrics) {
  return metrics.marketplaceFeeValue + metrics.paymentFeeValue + metrics.adsFeeValue
}

function formatBatchValidationError (error) {
  if (!error || !error.code) {
    return t("calculator.batch.invalidCsv")
  }

  if (error.code === "empty_file") {
    return t("calculator.batch.errorEmptyFile")
  }
  if (error.code === "invalid_file") {
    return t("calculator.batch.invalidCsv")
  }
  if (error.code === "unsupported_file") {
    return t("calculator.batch.unsupported")
  }
  if (error.code === "duplicate_mapping") {
    return t("calculator.batch.errorDuplicateMapping", { field: error.field })
  }
  if (error.code === "missing_header") {
    return t("calculator.batch.errorMissingHeader", { field: getBatchFieldLabel(error.field) })
  }
  if (error.code === "required") {
    return t("calculator.batch.errorRequired", { row: error.row, field: getBatchFieldLabel(error.field) })
  }
  if (error.code === "invalid_number") {
    return t("calculator.batch.errorInvalidNumber", { row: error.row, field: getBatchFieldLabel(error.field) })
  }
  if (error.code === "negative") {
    return t("calculator.batch.errorNegative", { row: error.row, field: getBatchFieldLabel(error.field) })
  }
  if (error.code === "percent_range") {
    return t("calculator.batch.errorPercentRange", { row: error.row, field: getBatchFieldLabel(error.field) })
  }

  return t("calculator.batch.invalidCsv")
}

function updateBatchAnalysis () {
  if (!batchSourceHeaders.value.length && !batchSourceRows.value.length) {
    batchParsedRows.value = []
    batchPreviewRows.value = []
    batchPreviewHeaders.value = []
    batchValidationErrorItems.value = [...batchInitialErrors.value]
    batchValidationErrors.value = batchInitialErrors.value.map(formatBatchValidationError)
    batchAppliedMappings.value = {}
    return
  }

  const analysis = analyzeBatchRows(batchSourceRows.value, batchSourceHeaders.value, {
    previewLimit: 5,
    maxErrors: 20,
    initialErrors: batchInitialErrors.value,
    headerMappings: batchHeaderMappings.value
  })

  batchParsedRows.value = analysis.rows
  batchPreviewRows.value = analysis.previewRows
  batchPreviewHeaders.value = analysis.headers.slice(0, 8)
  batchValidationErrorItems.value = analysis.errors
  batchValidationErrors.value = analysis.errors.map(formatBatchValidationError)
  batchAppliedMappings.value = analysis.appliedMappings
}

function buildBatchHeaderOptions (field) {
  const currentValue = batchHeaderMappings.value[field]
  const selectedElsewhere = new Set(
    Object.entries(batchHeaderMappings.value)
      .filter(([currentField, value]) => currentField !== field && value)
      .map(([, value]) => value)
  )

  return batchSourceHeaders.value
    .filter((header) => header === currentValue || !selectedElsewhere.has(header))
    .map((header) => ({
      label: header,
      value: header
    }))
}

function getBatchFieldLabel (field) {
  return batchFieldLabels.value[field] || field
}

function applyReverseQueryState () {
  const mode = String(route.query.mode || "").toLowerCase()
  if (mode !== "reverse") {
    return
  }

  const hasShipping =
    Object.prototype.hasOwnProperty.call(route.query, "ship") ||
    Object.prototype.hasOwnProperty.call(route.query, "shipping")
  const hasPaymentFee =
    Object.prototype.hasOwnProperty.call(route.query, "pfee") ||
    Object.prototype.hasOwnProperty.call(route.query, "paymentFee")
  const hasAdsFee =
    Object.prototype.hasOwnProperty.call(route.query, "afee") ||
    Object.prototype.hasOwnProperty.call(route.query, "adsFee")

  reverseOptionalFields.value = {
    shipping: hasShipping,
    paymentFee: hasPaymentFee,
    adsFee: hasAdsFee
  }

  const salePrice = parseQueryNumberOrNull(route.query.price)
  const productCost = parseQueryNumberOrNull(route.query.cost)
  const feePercent = parseQueryNumberOrNull(route.query.fee)
  const shipping = hasShipping ? parseQueryNumberOrNull(route.query.ship ?? route.query.shipping) : null
  const paymentFeePercent = hasPaymentFee ? parseQueryNumberOrNull(route.query.pfee ?? route.query.paymentFee) : null
  const adsFeePercent = hasAdsFee ? parseQueryNumberOrNull(route.query.afee ?? route.query.adsFee) : null

  reverseFormState.value = {
    salePrice,
    productCost,
    shipping,
    feePercent,
    paymentFeePercent,
    adsFeePercent
  }

  const hasCoreValues = [salePrice, productCost, feePercent].every((value) => value !== null)
  const normalizedTotalFee =
    normalizeNumber(feePercent) + normalizeNumber(paymentFeePercent) + normalizeNumber(adsFeePercent)
  reverseSubmitted.value = hasCoreValues && normalizeNumber(salePrice) > 0 && normalizedTotalFee < 100
  calculatorMode.value = "reverse"
}

function formatCurrency (value) {
  const number = Number(value || 0)
  const { locale: localeCode, currency } = currencyConfig.value

  const formattedNumber = number.toLocaleString(localeCode, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
  const symbol = currency === "BRL" ? "R$" : "$"

  return `${symbol} ${formattedNumber}`
}

function formatPercent (value) {
  const number = Number(value || 0)
  return `${number.toFixed(2)}%`
}

function formatCompactPercent (value) {
  const number = Number(value || 0)
  return Number.isInteger(number) ? `${number}%` : `${number.toFixed(2).replace(/\.?0+$/, "")}%`
}

function formatCompactNumber (value) {
  const number = Number(value || 0)
  return Number.isInteger(number) ? String(number) : number.toFixed(2).replace(/\.?0+$/, "")
}

function normalizeNumber (value) {
  const parsed = Number(value)
  if (Number.isNaN(parsed) || parsed < 0) {
    return 0
  }

  return parsed
}

function parseQueryNumberOrNull (value) {
  const parsed = Number(value)
  if (Number.isNaN(parsed) || parsed < 0) {
    return null
  }

  return parsed
}

function isBlank (value) {
  return value === null || value === undefined || String(value).trim() === ""
}

function isValidNonNegativeNumber (value) {
  const parsed = Number(value)
  return !Number.isNaN(parsed) && parsed >= 0
}

function getToneFromSign (value) {
  if (value > 0) {
    return "profit"
  }

  if (value < 0) {
    return "danger"
  }

  return "neutral"
}

function createInitialReverseFormState () {
  return {
    salePrice: null,
    productCost: null,
    shipping: null,
    feePercent: null,
    paymentFeePercent: null,
    adsFeePercent: null
  }
}

function createInitialOptionalFields () {
  return {
    shipping: false,
    paymentFee: false,
    adsFee: false
  }
}
</script>

<style scoped>
.preset-link {
  color: inherit;
  text-decoration: none;
}

.preset-link:hover,
.preset-link:focus-visible {
  color: var(--q-primary);
  text-decoration: underline;
}

.break-even-banner--dark {
  background: #1d1d1d !important;
  color: #a8a8a8 !important;
}

@media (max-width: 640px) {
  .break-even-banner__content {
    align-items: stretch;
  }

  .break-even-banner__action {
    width: 100%;
  }

  .break-even-banner__action :deep(.q-btn) {
    width: 100%;
  }
}

.batch-section {
  overflow-x: hidden;
}

.calculator-header-toggles {
  gap: 4px;
}

.calculator-option-toggle {
  min-height: 44px;
}

.batch-summary-card,
.batch-mapping-card,
.batch-preview {
  min-width: 0;
}

.batch-preview-table-wrap {
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-x: contain;
}

.batch-preview-table :deep(table) {
  width: 100%;
  table-layout: fixed;
}

.batch-preview-table :deep(th),
.batch-preview-table :deep(td) {
  white-space: normal;
  word-break: break-word;
}

.batch-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.batch-action-btn {
  flex: 1 1 220px;
  min-width: 0;
}

@media (max-width: 740px) {
  .batch-actions {
    justify-content: flex-start;
  }
}
</style>
