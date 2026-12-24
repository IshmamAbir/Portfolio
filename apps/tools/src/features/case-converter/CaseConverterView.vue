<template>
  <main id="main-content" class="section case-converter">
    <div class="site-container">
      <router-link to="/">{{ $t('case_converter.back') }}</router-link>
      <h1 class="section-heading" tabindex="-1">{{ $t('case_converter.title') }}</h1>
      <p class="section-intro">{{ $t('case_converter.description') }}</p>
      <p class="case-help">{{ $t('case_converter.privacy') }}</p>
      <fieldset class="case-modes">
        <legend>{{ $t('case_converter.choose_mode') }}</legend>
        <section v-for="group in groups" :key="group" :aria-labelledby="'case-group-' + group">
          <h2 :id="'case-group-' + group">{{ $t('case_converter.groups.' + group) }}</h2>
          <div class="mode-options">
            <label v-for="mode in modes.filter(mode => mode.group === group)" :key="mode.id" :for="'case-mode-' + mode.id">
              <input :id="'case-mode-' + mode.id" type="radio" name="case-mode" :value="mode.id" :checked="style === mode.id" @change="changeStyle(mode.id)">
              {{ $t(mode.labelKey) }}
            </label>
          </div>
        </section>
      </fieldset>
      <label class="line-option" for="case-per-line"><input id="case-per-line" type="checkbox" :checked="perLine" aria-describedby="case-line-help" @change="changePerLine($event.target.checked)">{{ $t('case_converter.per_line') }}</label>
      <p id="case-line-help" class="case-help">{{ $t('case_converter.per_line_help') }}</p>
      <div class="case-toolbar">
        <v-btn variant="outlined" @click="sample">{{ $t('case_converter.sample') }}</v-btn>
        <v-btn variant="text" @click="clear">{{ $t('case_converter.clear') }}</v-btn>
        <v-btn color="primary" :disabled="!input.trim() || isComposing" :aria-disabled="isProcessing" @click="process">{{ $t('case_converter.convert') }}</v-btn>
      </div>
      <div class="case-editors" :aria-busy="isProcessing">
        <div class="case-editor">
          <div class="editor-heading"><label for="case-input">{{ $t('case_converter.input') }}</label></div>
          <textarea id="case-input" ref="input" :value="input" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" aria-describedby="case-limits" @input="changeInput($event.target.value)" @compositionstart="startComposition" @compositionend="endComposition" />
          <p class="byte-count">{{ inputBytes === null ? $t('case_converter.over_limit') : $t('case_converter.bytes', { count: inputBytes }) }}</p>
        </div>
        <div class="case-editor">
          <div class="editor-heading">
            <label for="case-output">{{ $t('case_converter.result') }}<template v-if="outputStyle">: {{ $t('case_converter.modes.' + outputStyle) }}</template></label>
            <div class="result-actions">
              <v-btn size="small" variant="text" :disabled="!hasOutput" @click="copy">{{ $t('case_converter.copy') }}</v-btn>
              <v-btn size="small" variant="text" :disabled="!hasOutput" @click="download">{{ $t('case_converter.download') }}</v-btn>
            </div>
          </div>
          <textarea id="case-output" ref="output" :value="preview" :aria-describedby="previewTruncated ? 'case-preview-note' : undefined" readonly spellcheck="false" wrap="off" />
          <p v-if="previewTruncated" id="case-preview-note" class="case-help preview-notice">{{ $t('case_converter.preview_notice') }}</p>
          <p class="byte-count">{{ $t('case_converter.bytes', { count: outputBytes }) }}</p>
        </div>
      </div>
      <div class="status-container">
        <p v-if="message && isError" class="case-status error-message" role="alert">{{ $t('case_converter.messages.' + message) }}</p>
        <p class="case-status" role="status" aria-live="polite">{{ message && !isError ? $t('case_converter.messages.' + message) : '' }}</p>
      </div>
      <p id="case-limits" class="case-help">{{ $t('case_converter.limits') }}</p>
      <details class="case-rules">
        <summary>{{ $t('case_converter.help_title') }}</summary>
        <p v-for="key in ['examples', 'writing', 'developer', 'fun', 'smallcaps']" :key="key">{{ $t('case_converter.help.' + key) }}</p>
      </details>
    </div>
    <ToolToast :notification="toastNotification" />
  </main>
</template>
<script>
import { markRaw } from "vue";
import { CASE_MODES, CASE_LIMITS } from "./converter.js";
import ToolToast from "../../components/ToolToast.vue";

export default {
  name: "CaseConverterView",
  components: { ToolToast },
  data: () => ({ modes: CASE_MODES, groups: ["writing", "fun", "developer"], input: "", style: "lower", perLine: false, isComposing: false, isProcessing: false, output: "", preview: "", previewTruncated: false, outputBytes: 0, outputStyle: null, revision: 0, outputRevision: -1, copyRequest: 0, worker: null, active: true, message: null, isError: false, downloads: new Map() }),
  computed: {
    inputBytes() { return this.input.length > CASE_LIMITS.inputBytes ? null : new TextEncoder().encode(this.input).length; },
    hasOutput() { return this.outputRevision === this.revision && this.output.length > 0; },
    toastNotification() {
      if (!this.message || (!this.isError && this.message !== "COPIED")) return null;
      return { key: "case_converter.messages." + this.message, tone: this.isError ? "error" : "success" };
    },
  },
  mounted() { window.addEventListener("pagehide", this.clearForDeparture); },
  beforeUnmount() {
    this.active = false;
    this.clearForDeparture();
    window.removeEventListener("pagehide", this.clearForDeparture);
  },
  methods: {
    cancelProcessing() { this.worker?.terminate(); this.worker = null; this.isProcessing = false; },
    invalidate() {
      this.revision++;
      this.cancelProcessing();
      this.output = this.preview = "";
      this.previewTruncated = false;
      this.outputBytes = 0;
      this.outputStyle = null;
      this.outputRevision = -1;
      this.message = null;
      this.isError = false;
    },
    releaseDownloads() {
      for (const [url, timer] of this.downloads) { clearTimeout(timer); URL.revokeObjectURL(url); }
      this.downloads.clear();
    },
    clearForDeparture() {
      this.changeInput("");
      this.style = "lower";
      this.perLine = this.isComposing = false;
      // Clear native editors before a possible BFCache freeze.
      if (this.$refs.input) this.$refs.input.value = "";
      if (this.$refs.output) this.$refs.output.value = "";
      this.releaseDownloads();
    },
    notify(code, isError = false) { this.message = code; this.isError = isError; },
    changeInput(value) { this.invalidate(); this.input = value; },
    changeStyle(value) { this.invalidate(); this.style = value; },
    changePerLine(value) { this.invalidate(); this.perLine = value; },
    startComposition() { this.invalidate(); this.isComposing = true; },
    endComposition(event) { this.changeInput(event.target.value); this.isComposing = false; },
    clear() { this.clearForDeparture(); this.$refs.input.focus(); },
    sample() {
      if (this.input.length && !window.confirm(this.$t("case_converter.sample_confirm"))) return;
      this.changeInput("Hello world!\nXMLHttpRequest example");
      this.isComposing = false;
      this.$refs.input.focus();
    },
    process() {
      if (this.isProcessing || this.isComposing || !this.input.trim()) return;
      this.invalidate();
      if (this.input.length > CASE_LIMITS.inputBytes || this.inputBytes > CASE_LIMITS.inputBytes) { this.notify("INPUT_TOO_LARGE", true); return; }
      const id = this.revision, style = this.style;
      this.isProcessing = true;
      this.notify("PROCESSING");
      try {
        const worker = markRaw(new Worker(new URL("./converter.worker.js", import.meta.url), { type: "module" }));
        this.worker = worker;
        const failed = event => {
          event.preventDefault?.();
          if (!this.active || this.worker !== worker) return;
          this.cancelProcessing();
          this.notify("PROCESSING_FAILED", true);
        };
        worker.onerror = worker.onmessageerror = failed;
        worker.onmessage = ({ data }) => {
          if (!this.active || this.worker !== worker || !this.isProcessing || data?.id !== id || id !== this.revision) return;
          this.cancelProcessing();
          const result = data.result;
          if (!result.ok) { this.notify(result.error.code, true); return; }
          this.output = result.output;
          this.preview = result.preview;
          this.previewTruncated = result.previewTruncated;
          this.outputBytes = result.outputBytes;
          this.outputStyle = style;
          this.outputRevision = id;
          this.notify(result.output ? "CONVERTED" : "NO_TEXT");
        };
        worker.postMessage({ id, text: this.input, style, perLine: this.perLine });
      } catch { this.cancelProcessing(); this.notify("PROCESSING_FAILED", true); }
    },
    async copy() {
      if (!this.hasOutput) return;
      const revision = this.revision, request = ++this.copyRequest;
      try {
        await navigator.clipboard.writeText(this.output);
        if (this.active && revision === this.revision && request === this.copyRequest) this.notify("COPIED");
      } catch {
        if (this.active && revision === this.revision && request === this.copyRequest) this.notify(this.previewTruncated ? "COPY_FAILED_PREVIEW" : "COPY_FAILED", true);
      }
    },
    download() {
      if (!this.hasOutput) return;
      const url = URL.createObjectURL(new Blob([this.output], { type: "text/plain;charset=utf-8" }));
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "case-converted.txt";
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      const timer = setTimeout(() => { URL.revokeObjectURL(url); this.downloads.delete(url); }, 1000);
      this.downloads.set(url, timer);
    },
  },
};
</script>
<style scoped>
h1 { margin-top: 24px; scroll-margin-top: 110px; }
.section-intro { margin-bottom: 12px; }
.case-help, .byte-count { color: rgb(var(--v-theme-secondary)); font-size: .875rem; }
.case-help { margin-bottom: 16px; }
.case-modes { border: 1px solid rgb(var(--v-theme-outline)); border-radius: 8px; padding: 12px 16px; margin-bottom: 16px; min-width: 0; }
.case-modes legend { padding: 0 8px; font-weight: 600; }
.case-modes section + section { margin-top: 12px; }
.case-modes h2 { font: 600 1rem/1.5 var(--font-sans); }
.mode-options, .case-toolbar, .result-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.mode-options label, .line-option { display: flex; align-items: center; gap: 8px; min-height: 44px; padding: 4px 8px; cursor: pointer; }
input { accent-color: rgb(var(--v-theme-primary)); width: 18px; height: 18px; flex-shrink: 0; }
.case-toolbar { margin-bottom: 20px; }
.case-toolbar :deep(.v-btn), .result-actions :deep(.v-btn), summary { min-height: 44px; }
.case-editors { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; }
.case-editor { min-width: 0; }
.editor-heading { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; min-height: 48px; margin-bottom: 8px; }
.editor-heading label { font-weight: 600; }
textarea { display: block; width: 100%; height: 360px; resize: vertical; overflow: auto; padding: 16px; border: 1px solid rgb(var(--v-theme-outline)); border-radius: 8px; font: .875rem/1.7 var(--font-mono); background: rgb(var(--v-theme-surface)); color: rgb(var(--v-theme-on-surface)); }
.byte-count { margin: 8px 0 0; }
.status-container { min-height: 56px; padding-top: 16px; }
.error-message { color: rgb(var(--v-theme-error)); }
textarea:focus-visible, input:focus-visible, summary:focus-visible { outline: 2px solid rgb(var(--v-theme-info)); outline-offset: 5px; }
summary { cursor: pointer; padding-block: 10px; }
.case-rules p { margin-top: 12px; }
@media (min-width: 960px) { .case-editors { grid-template-columns: repeat(2, minmax(0, 1fr)); } textarea { height: 440px; } }
</style>
