<template>
  <main id="main-content" class="section directory">
    <div class="site-container">
    <p class="eyebrow">{{ $t('directory.eyebrow') }}</p>
    <h1 class="section-heading" tabindex="-1">{{ $t('directory.title') }}</h1>
    <p class="section-intro">{{ $t('directory.intro') }}</p>
    <div class="tool-grid">
      <article v-for="tool in tools" :key="tool.id" class="tool-card" :class="{ 'tool-card-available': tool.status === 'available' }">
        <svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><path :d="tool.iconPath" /></svg>
        <p class="status">{{ $t('status.' + tool.status) }}</p>
        <h2 :id="tool.id" tabindex="-1">{{ tool.name[$i18n.locale] }}</h2>
        <p>{{ tool.description[$i18n.locale] }}</p>
        <router-link v-if="tool.status === 'available'" class="tool-card-link" :to="tool.path" :aria-labelledby="tool.id + ' ' + tool.id + '-open'">
          <span :id="tool.id + '-open'" class="tool-card-action">{{ $t('directory.open') }} <span aria-hidden="true">→</span></span>
        </router-link>
      </article>
    </div>
    </div>
  </main>
</template>
<script>
import { toolCatalog } from "@tools/catalog.mjs";
export default {
  name: "ToolsDirectoryView",
  data: () => ({ tools: toolCatalog }),
};
</script>
<style scoped>
.directory .section-intro { margin-bottom: 48px; }
h1, h2 { scroll-margin-top: 100px; }
.tool-grid { display: grid; grid-template-columns: 1fr; gap: 24px; }
.tool-card { position: relative; border: 1px solid rgb(var(--v-theme-outline)); border-radius: 12px; background: rgb(var(--v-theme-surface)); padding: 28px; scroll-margin-top: 100px; }
.tool-card-available:hover, .tool-card-available:focus-within { border-color: rgb(var(--v-theme-primary)); box-shadow: 0 4px 16px rgba(var(--v-theme-primary), .12); }
.tool-card-link { display: flex; justify-content: flex-end; margin-top: 20px; text-decoration: none; }
.tool-card-link::after { content: ""; position: absolute; inset: 0; border-radius: 12px; }
.tool-card-link:focus-visible { outline: none; }
.tool-card-link:focus-visible::after { outline: 3px solid rgb(var(--v-theme-info)); outline-offset: 4px; }
.tool-card-action { display: inline-flex; align-items: center; gap: 12px; min-height: 44px; padding: 8px 16px; border-radius: 8px; background: rgb(var(--v-theme-primary)); color: rgb(var(--v-theme-on-primary)); font-weight: 600; }
@media (hover: hover) and (pointer: fine) {
  .tool-card-action { opacity: 0; }
  .tool-card-available:hover .tool-card-action, .tool-card-available:focus-within .tool-card-action { opacity: 1; }
}
@media (prefers-reduced-motion: no-preference) {
  .tool-card-available { transition: border-color .18s, box-shadow .18s; }
  .tool-card-action { transition: opacity .18s; }
}
.tool-icon { width: 32px; height: 32px; fill: rgb(var(--v-theme-primary)); margin-bottom: 20px; }
.status { color: rgb(var(--v-theme-secondary)); font-family: var(--font-mono); font-size: .75rem; margin-bottom: 12px; }
h2 { font-size: 1.375rem; margin-bottom: 12px; }
.tool-card > p:last-of-type { color: rgb(var(--v-theme-secondary)); margin-bottom: 0; }
@media (min-width: 600px) { .tool-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (min-width: 1280px) { .tool-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
</style>
