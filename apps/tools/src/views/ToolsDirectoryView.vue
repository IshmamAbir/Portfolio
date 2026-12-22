<template>
  <main id="main-content" class="section directory">
    <div class="site-container">
    <p class="eyebrow">{{ $t('directory.eyebrow') }}</p>
    <h1 class="section-heading" tabindex="-1">{{ $t('directory.title') }}</h1>
    <p class="section-intro">{{ $t('directory.intro') }}</p>
    <div class="tool-grid">
      <article v-for="tool in tools" :key="tool.id" class="tool-card">
        <svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><path :d="tool.iconPath" /></svg>
        <p class="status">{{ $t('status.' + tool.status) }}</p>
        <h2 :id="tool.id" tabindex="-1">{{ tool.name[$i18n.locale] }}</h2>
        <p>{{ tool.description[$i18n.locale] }}</p>
        <a v-if="tool.status === 'available'" :href="toolHref(tool, origin)">{{ $t('directory.open') }}</a>
      </article>
    </div>
    </div>
  </main>
</template>
<script>
import { toolCatalog, toolHref } from "@tools/catalog.mjs";
export default {
  name: "ToolsDirectoryView",
  data: () => ({ tools: toolCatalog, origin: window.location.origin }),
  methods: { toolHref },
};
</script>
<style scoped>
.directory .section-intro { margin-bottom: 48px; }
h1, h2 { scroll-margin-top: 100px; }
.tool-grid { display: grid; grid-template-columns: 1fr; gap: 24px; }
.tool-card { border: 1px solid rgb(var(--v-theme-outline)); border-radius: 12px; background: rgb(var(--v-theme-surface)); padding: 28px; scroll-margin-top: 100px; }
.tool-icon { width: 32px; height: 32px; fill: rgb(var(--v-theme-primary)); margin-bottom: 20px; }
.status { color: rgb(var(--v-theme-secondary)); font-family: var(--font-mono); font-size: .75rem; margin-bottom: 12px; }
h2 { font-size: 1.375rem; margin-bottom: 12px; }
.tool-card > p:last-of-type { color: rgb(var(--v-theme-secondary)); margin-bottom: 0; }
@media (min-width: 600px) { .tool-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1280px) { .tool-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
</style>
