<template>
  <div v-if="origin" class="tools-navigation" :class="{ 'tools-mobile': mobile }" @pointerenter="hoverOpen" @pointerleave="hoverClose" @focusout="focusOut">
    <div class="tools-activator">
      <a :href="home" :aria-current="active ? 'page' : undefined" @click="$emit('navigate')">{{ $t('ui.tools') }}</a>
      <v-btn ref="trigger" variant="text" icon="mdi-chevron-down" :aria-label="$t('tools_menu.toggle')" :aria-expanded="open" :aria-controls="menuId" @click="toggle" @keydown.down.stop.prevent="openAndFocus" />
    </div>
    <div v-if="open" :id="menuId" ref="items" class="tools-shortcuts">
      <a v-for="tool in shortcuts" :key="tool.id" :href="toolHref(tool, origin)" @click="navigate"><svg viewBox="0 0 24 24" aria-hidden="true"><path :d="tool.iconPath" /></svg><span>{{ tool.name[$i18n.locale] }}<small>{{ $t('tools_menu.' + tool.status) }}</small></span></a>
      <a class="tools-all" :href="home" @click="navigate">{{ $t('tools_menu.all') }}</a>
    </div>
  </div>
</template>
<script>
import { toolShortcuts, toolHref } from "../tools/catalog.mjs";
export default {
  name: "AppToolsMenu",
  props: { origin: { type: String, required: true }, mobile: Boolean, active: Boolean },
  emits: ["navigate"],
  data: () => ({ open: false, hoverTimer: null }),
  computed: {
    shortcuts() { return toolShortcuts(); },
    home() { return new URL("/", this.origin).href; },
    menuId() { return this.mobile ? "mobile-tools-shortcuts" : "desktop-tools-shortcuts"; },
  },
  mounted() { document.addEventListener("keydown", this.handleEscape, true); document.addEventListener("pointerdown", this.outsideClick, true); },
  beforeUnmount() { clearTimeout(this.hoverTimer); document.removeEventListener("keydown", this.handleEscape, true); document.removeEventListener("pointerdown", this.outsideClick, true); },
  watch: { "$route.fullPath"() { this.close(); }, "$vuetify.display.mdAndUp"() { this.close(); }, mobile() { this.close(); } },
  methods: {
    toolHref,
    handleEscape(event) { if (this.open && event.key === "Escape") { event.preventDefault(); event.stopPropagation(); this.close(true); } },
    outsideClick(event) { if (this.open && !this.$el.contains(event.target)) this.close(); },
    focusOut(event) { if (!this.$el.contains(event.relatedTarget)) this.close(); },
    hoverOpen(event) { if (this.mobile || event.pointerType !== "mouse") return; clearTimeout(this.hoverTimer); this.hoverTimer = setTimeout(() => { this.open = true; }, 150); },
    hoverClose(event) { if (this.mobile || event.pointerType !== "mouse") return; clearTimeout(this.hoverTimer); if (!this.$el.contains(document.activeElement)) this.hoverTimer = setTimeout(() => this.close(), 200); },
    toggle() { clearTimeout(this.hoverTimer); this.open = !this.open; },
    close(focus = false) { clearTimeout(this.hoverTimer); this.open = false; if (focus) this.$refs.trigger?.$el.focus(); },
    async openAndFocus() { clearTimeout(this.hoverTimer); this.open = true; await this.$nextTick(); this.$refs.items?.querySelector("a")?.focus(); },
    navigate() { this.close(); this.$emit("navigate"); },
  },
};
</script>
<style scoped>
.tools-navigation { position: relative; display: inline-flex; align-items: center; }
.tools-activator { display: flex; align-items: center; }
.tools-activator > a { color: rgb(var(--v-theme-secondary)); font-family: var(--font-mono); font-size: .875rem; text-decoration: none; }
.tools-activator > a:hover { color: rgb(var(--v-theme-primary)); }
.tools-activator :deep(.v-btn) { width: 28px; min-height: 44px; height: 44px; }
.tools-activator :deep(.v-icon) { font-size: 18px; }
.tools-shortcuts { position: absolute; right: 0; top: 100%; z-index: 1; width: min(320px, calc(100vw - 32px)); padding: 8px; background: rgb(var(--v-theme-surface)); color: rgb(var(--v-theme-on-surface)); border: 1px solid rgb(var(--v-theme-outline)); border-radius: 8px; box-shadow: 0 12px 32px #0002; }
.tools-shortcuts a { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 12px; color: inherit; text-decoration: none; font-size: .875rem; border-radius: 4px; }
.tools-shortcuts a:hover, .tools-shortcuts a:focus-visible { background: rgba(var(--v-theme-primary), .08); }
.tools-shortcuts svg { flex-shrink: 0; width: 24px; height: 24px; fill: rgb(var(--v-theme-primary)); }
.tools-shortcuts small { display: block; color: rgb(var(--v-theme-secondary)); font-size: .75rem; }
.tools-shortcuts .tools-all { margin-top: 4px; border-top: 1px solid rgb(var(--v-theme-outline)); color: rgb(var(--v-theme-primary)); }
.tools-mobile { display: block; }
.tools-mobile .tools-activator { justify-content: space-between; }
.tools-mobile .tools-activator > a { display: block; padding: 12px 8px; font-family: inherit; font-size: 1.5rem; color: rgb(var(--v-theme-on-surface)); }
.tools-mobile .tools-activator :deep(.v-btn) { width: 44px; }
.tools-mobile .tools-shortcuts { position: static; width: 100%; box-shadow: none; }
</style>
