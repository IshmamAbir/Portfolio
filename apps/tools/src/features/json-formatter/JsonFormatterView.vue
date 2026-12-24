<template>
  <main id="main-content" class="section formatter">
    <div class="site-container">
      <router-link to="/">{{ $t('json_formatter.back') }}</router-link>
      <h1 class="section-heading" tabindex="-1">{{ $t('json_formatter.title') }}</h1>
      <p class="section-intro">{{ $t('json_formatter.description') }}</p>
      <p class="formatter-help">{{ $t('json_formatter.privacy') }}</p>
      <div class="formatter-toolbar">
        <v-btn variant="outlined" @click="$refs.file.click()">{{ $t('json_formatter.open') }}</v-btn>
        <input ref="file" class="file-picker" type="file" accept=".json,.txt,application/json,text/plain" tabindex="-1" aria-hidden="true" @change="openFile">
        <v-btn variant="outlined" @click="sample">{{ $t('json_formatter.sample') }}</v-btn>
        <v-btn variant="text" @click="clear">{{ $t('json_formatter.clear') }}</v-btn>
      </div>
      <div class="formatter-toolbar">
        <label for="json-indent">{{ $t('json_formatter.indent') }}</label>
        <select id="json-indent" :value="indent" @change="changeIndent($event.target.value)">
          <option value="2">{{ $t('json_formatter.spaces2') }}</option>
          <option value="4">{{ $t('json_formatter.spaces4') }}</option>
          <option value="tab">{{ $t('json_formatter.tab') }}</option>
        </select>
        <v-btn color="primary" :disabled="isReading || isProcessing" @click="process('format')">{{ $t('json_formatter.format') }}</v-btn>
        <v-btn variant="outlined" :disabled="isReading || isProcessing" @click="process('minify')">{{ $t('json_formatter.minify') }}</v-btn>
        <v-btn variant="outlined" :disabled="isReading || isProcessing" @click="process('validate')">{{ $t('json_formatter.validate') }}</v-btn>
      </div>
      <div class="formatter-editors" :aria-busy="isReading || isProcessing">
        <div class="formatter-editor">
          <div class="editor-heading"><label for="json-input">{{ $t('json_formatter.input') }}</label></div>
          <textarea id="json-input" ref="input" :value="input" :class="{ 'input-valid': inputValidity === true, 'input-invalid': inputValidity === false }" :aria-invalid="inputValidity === false ? 'true' : undefined" spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" aria-describedby="json-limits" @input="changeInput($event.target.value)" />
          <p class="byte-count">{{ inputBytes === null ? $t('json_formatter.over_limit') : $t('json_formatter.bytes', { count: inputBytes }) }}</p>
        </div>
        <div class="formatter-editor">
          <div class="editor-heading">
            <label for="json-output">{{ $t('json_formatter.result') }}</label>
            <div class="result-actions">
              <v-btn size="small" variant="text" :disabled="!hasOutput" @click="copy">{{ $t('json_formatter.copy') }}</v-btn>
              <v-btn size="small" variant="text" :disabled="!hasOutput" @click="download">{{ $t('json_formatter.download') }}</v-btn>
            </div>
          </div>
          <textarea id="json-output" :value="preview" :aria-describedby="previewTruncated ? 'json-preview-note' : undefined" readonly spellcheck="false" wrap="off" />
          <p v-if="previewTruncated" id="json-preview-note" class="formatter-help preview-notice">{{ $t('json_formatter.preview_notice') }}</p>
          <p class="byte-count">{{ $t('json_formatter.bytes', { count: outputBytes }) }}</p>
        </div>
      </div>
      <div class="status-container">
        <p v-if="message && isError" class="formatter-status error-message" role="alert">{{ translatedMessage }}</p>
        <p class="formatter-status" role="status" aria-live="polite">{{ message && !isError ? translatedMessage : '' }}</p>
      </div>
      <p id="json-limits" class="formatter-help">{{ $t('json_formatter.limits') }}</p>
      <p class="formatter-help">{{ $t('json_formatter.help') }}</p>
    </div>
    <ToolToast :notification="toastNotification" />
  </main>
</template>
<script>
import { markRaw } from "vue";
import { JSON_LIMITS } from "./formatter.js";
import { readJsonFile } from "./files.js";
import ToolToast from "../../components/ToolToast.vue";

export default {
  name: "JsonFormatterView",
  components: { ToolToast },
  data: () => ({ input: "", inputValidity: null, output: "", preview: "", previewTruncated: false, outputBytes: 0, indent: "2", outputMode: null, revision: 0, copyRequest: 0, outputRevision: -1, message: null, isError: false, isReading: false, isProcessing: false, worker: null, active: true, downloads: new Map() }),
  computed: {
    inputBytes() { return this.input.length > JSON_LIMITS.inputBytes ? null : new TextEncoder().encode(this.input).length; },
    hasOutput() { return this.outputRevision === this.revision && this.outputMode !== null; },
    translatedMessage() { return this.$t("json_formatter.messages." + this.message.code, this.message); },
    toastNotification() {
      if (!this.message || (!this.isError && !["COPIED", "MINIFIED", "VALID"].includes(this.message.code))) return null;
      return { key: "json_formatter.messages." + this.message.code, params: this.message, tone: this.isError ? "error" : "success" };
    },
  },
  mounted() { window.addEventListener("pagehide", this.clearForDeparture); },
  beforeUnmount() {
    this.active = false;
    this.revision++;
    this.cancelProcessing();
    window.removeEventListener("pagehide", this.clearForDeparture);
    this.releaseDownloads();
  },
  methods: {
    cancelProcessing() {
      this.worker?.terminate();
      this.worker = null;
      this.isProcessing = false;
    },
    releaseDownloads() {
      for (const [url, timer] of this.downloads) { clearTimeout(timer); URL.revokeObjectURL(url); }
      this.downloads.clear();
    },
    clearForDeparture() {
      this.changeInput("");
      this.cancelProcessing();
      this.indent = "2";
      this.$refs.file.value = "";
      // BFCache can freeze before Vue's next render; clear native values too.
      this.$refs.input.value = "";
      this.$el.querySelector("#json-output").value = "";
      this.releaseDownloads();
    },
    invalidate() {
      this.revision++;
      if (this.isProcessing) this.cancelProcessing();
      this.output = "";
      this.preview = "";
      this.previewTruncated = false;
      this.outputBytes = 0;
      this.isReading = false;
      this.outputMode = null;
      this.outputRevision = -1;
      this.message = null;
      this.isError = false;
      this.inputValidity = null;
    },
    notify(code, isError = false) { this.message = { code }; this.isError = isError; },
    changeInput(value) { this.invalidate(); this.input = value; },
    changeIndent(value) { this.invalidate(); this.indent = value; },
    clear() { this.changeInput(""); this.cancelProcessing(); this.releaseDownloads(); this.indent = "2"; this.$refs.file.value = ""; this.$refs.input.focus(); },
    sample() { this.changeInput('{"name":"Sample","active":true,"items":[1,2,3],"details":{"value":9007199254740993}}'); },
    process(mode) {
      if (this.isReading || this.isProcessing) return;
      this.invalidate();
      if (this.input.length > JSON_LIMITS.inputBytes || this.inputBytes > JSON_LIMITS.inputBytes) {
        this.inputValidity = false;
        this.notify("INPUT_TOO_LARGE", true);
        return;
      }
      const id = this.revision;
      this.isProcessing = true;
      this.notify("PROCESSING");
      try {
        if (!this.worker) {
          const worker = markRaw(new Worker(new URL("./formatter.worker.js", import.meta.url), { type: "module" }));
          this.worker = worker;
          const failed = event => {
            event.preventDefault?.();
            if (!this.active || this.worker !== worker) return;
            const pending = this.isProcessing;
            this.cancelProcessing();
            if (pending) this.notify("PROCESSING_FAILED", true);
          };
          worker.onerror = failed;
          worker.onmessageerror = failed;
        }
        this.worker.onmessage = ({ data }) => {
          if (!this.active || !this.isProcessing || data?.id !== id || id !== this.revision) return;
          this.isProcessing = false;
          this.applyResult(data.result, mode);
        };
        this.worker.postMessage({ id, text: this.input, mode, indent: this.indent });
      } catch {
        this.cancelProcessing();
        this.notify("PROCESSING_FAILED", true);
      }
    },
    applyResult(result, mode) {
      this.inputValidity = result.ok && mode !== "validate" ? null : result.ok;
      if (!result.ok) { this.message = result.error; this.isError = true; return; }
      if (mode !== "validate") {
        this.output = result.output;
        this.preview = result.preview;
        this.previewTruncated = result.previewTruncated;
        this.outputBytes = result.outputBytes;
        this.outputMode = mode;
        this.outputRevision = this.revision;
      }
      this.notify(mode === "validate" ? "VALID" : mode === "format" ? "FORMATTED" : "MINIFIED");
    },
    async copy() {
      if (!this.hasOutput) return;
      const revision = this.revision;
      const request = ++this.copyRequest;
      try {
        await navigator.clipboard.writeText(this.output);
        if (this.active && revision === this.revision && request === this.copyRequest && !this.isReading) this.notify("COPIED");
      } catch {
        if (this.active && revision === this.revision && request === this.copyRequest && !this.isReading) this.notify(this.previewTruncated ? "COPY_FAILED_PREVIEW" : "COPY_FAILED", true);
      }
    },
    async openFile(event) {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (!file) return;
      this.cancelProcessing();
      const revision = ++this.revision;
      this.isReading = true;
      this.notify("FILE_READING");
      // Keep the current successful result usable if this read fails.
      if (this.outputMode !== null) this.outputRevision = revision;
      const result = await readJsonFile(file);
      if (!this.active || revision !== this.revision) return;
      this.isReading = false;
      if (!result.ok) { this.notify(result.error.code, true); return; }
      this.changeInput(result.text);
      this.notify("FILE_LOADED");
    },
    download() {
      if (!this.hasOutput) return;
      const url = URL.createObjectURL(new Blob([this.output], { type: "application/json;charset=utf-8" }));
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = this.outputMode === "minify" ? "minified.json" : "formatted.json";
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
.formatter-help, .byte-count { color: rgb(var(--v-theme-secondary)); font-size: .875rem; }
.formatter-help { margin-bottom: 16px; }
.formatter-toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-bottom: 20px; }
.formatter-toolbar :deep(.v-btn), .result-actions :deep(.v-btn) { min-height: 44px; }
select { border: 1px solid rgb(var(--v-theme-outline)); border-radius: 6px; padding: 8px 30px 8px 12px; color: rgb(var(--v-theme-on-surface)); background: rgb(var(--v-theme-surface)); }
.file-picker { display: none; }
.formatter-editors { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; }
.formatter-editor { min-width: 0; }
.editor-heading { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; min-height: 48px; margin-bottom: 8px; }
.editor-heading label { font-weight: 600; }
.result-actions { display: flex; flex-wrap: wrap; }
textarea { display: block; width: 100%; height: 360px; resize: vertical; overflow: auto; padding: 16px; border: 1px solid rgb(var(--v-theme-outline)); border-radius: 8px; font: .875rem/1.7 var(--font-mono); background: rgb(var(--v-theme-surface)); color: rgb(var(--v-theme-on-surface)); }
textarea.input-valid { --validation-color: var(--v-theme-success); }
textarea.input-invalid { --validation-color: var(--v-theme-error); }
textarea.input-valid, textarea.input-invalid {
  border-color: rgb(var(--validation-color));
  box-shadow: inset 0 0 0 1px rgb(var(--validation-color)), 0 0 0 2px rgba(var(--validation-color), .3), 0 0 14px rgba(var(--validation-color), .45);
}
.byte-count { margin: 8px 0 0; }
.status-container { min-height: 56px; padding-top: 16px; }
.error-message { color: rgb(var(--v-theme-error)); }
textarea:focus-visible, select:focus-visible { outline: 2px solid rgb(var(--v-theme-info)); outline-offset: 5px; }
@media (min-width: 960px) { .formatter-editors { grid-template-columns: repeat(2, minmax(0, 1fr)); } textarea { height: 440px; } }
</style>
