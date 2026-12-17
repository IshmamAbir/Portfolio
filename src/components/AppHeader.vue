<template>
  <header class="site-header">
    <div class="site-container header-inner">
      <router-link class="wordmark" :to="{ name: 'home', hash: '#home' }" :aria-label="'Ishmam Abir — ' + $t('header.home')"><img class="brand-mark" :src="brandLogo" alt="" width="32" height="32">Ishmam Abir</router-link>
      <nav class="desktop-nav" :aria-label="$t('ui.open_menu')">
        <template v-for="item in navigation" :key="item.id">
          <router-link v-if="item.to" :to="item.to" :aria-current-value="item.id === 'about' ? 'page' : 'false'">{{ $t('ui.' + item.id) }}</router-link>
          <a v-else :href="item.href">{{ $t('ui.' + item.id) }}</a>
        </template>
      </nav>
      <div class="header-controls">
        <app-language-selector />
        <v-btn variant="text" :icon="dark ? 'mdi-weather-sunny' : 'mdi-weather-night'" :aria-label="$t(dark ? 'ui.light_mode' : 'ui.dark_mode')" @click="toggleTheme" />
        <v-btn id="navigation-trigger" class="mobile-menu-button" variant="text" icon="mdi-menu" :aria-label="$t('ui.open_menu')" :aria-expanded="menuOpen" aria-controls="mobile-navigation" @click="menuOpen = true" />
      </div>
    </div>
    <v-dialog v-model="menuOpen" class="navigation-dialog" max-width="400" transition="slide-x-reverse-transition" activator="#navigation-trigger" :open-on-click="false" :aria-label="$t('ui.open_menu')">
      <v-card id="mobile-navigation" class="mobile-navigation">
        <div class="mobile-navigation-top">
          <router-link class="wordmark" :to="{ name: 'home', hash: '#home' }" @click="menuOpen = false"><img class="brand-mark" :src="brandLogo" alt="" width="32" height="32">Ishmam Abir</router-link>
          <v-btn variant="text" icon="mdi-close" :aria-label="$t('ui.close_menu')" @click="menuOpen = false" />
        </div>
        <nav :aria-label="$t('ui.open_menu')" class="mobile-links">
          <template v-for="item in navigation" :key="item.id">
            <router-link v-if="item.to" :to="item.to" :aria-current-value="item.id === 'about' ? 'page' : 'false'" @click="menuOpen = false">{{ $t('ui.' + item.id) }}</router-link>
            <a v-else :href="item.href" @click="menuOpen = false">{{ $t('ui.' + item.id) }}</a>
          </template>
        </nav>
        <div class="mobile-preferences">
          <app-language-selector variant="outlined" dropdown-only />
          <v-btn variant="outlined" :prepend-icon="dark ? 'mdi-weather-sunny' : 'mdi-weather-night'" @click="toggleTheme">{{ $t(dark ? 'ui.light_mode' : 'ui.dark_mode') }}</v-btn>
        </div>
      </v-card>
    </v-dialog>
  </header>
</template>
<script>
import { savePreference } from "@/includes/preferences";
import { siteInfo } from "@/data/site.data";
import { assetUrl } from "@/includes/assets";
import AppLanguageSelector from "@/components/AppLanguageSelector.vue";
export default {
  name: "AppHeader",
  components: { AppLanguageSelector },
  data: () => ({ menuOpen: false }),
  computed: {
    dark() { return this.$vuetify.theme.current.dark; },
    brandLogo() { return assetUrl(`branding/fuji-circuit-${this.dark ? "dark" : "light"}.svg`); },
    navigation() {
      return [
        { id: "work", to: { name: "home", hash: "#project" } },
        { id: "experience", to: { name: "home", hash: "#experience" } },
        { id: "ai_workbench", to: { name: "home", hash: "#ai-workbench" } },
        { id: "about", to: { name: "about" } },
        { id: "blog", to: siteInfo.blogUrl ? undefined : { name: "home", hash: "#blog" }, href: siteInfo.blogUrl || undefined },
        { id: "contact", to: { name: "home", hash: "#contacts" } },
      ];
    },
  },
  watch: {
    "$vuetify.display.mdAndUp"(expanded) { if (expanded) this.menuOpen = false; },
  },
  methods: {
    toggleTheme() {
      const theme = this.dark ? "light" : "dark";
      this.$vuetify.theme.change(theme);
      savePreference("portfolio-theme", theme);
    },
  },
};
</script>
<style scoped>
.site-header { position: sticky; top: 0; z-index: 100; border-bottom: 1px solid rgb(var(--v-theme-outline)); background: rgb(var(--v-theme-background)); }
.header-inner { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 32px; min-height: 80px; padding-block: 12px; }
.wordmark { display: inline-flex; align-items: center; gap: 12px; color: rgb(var(--v-theme-on-surface)); font-family: var(--font-mono); font-weight: 500; font-size: 1rem; text-decoration: none; white-space: nowrap; }
.brand-mark { display: block; flex-shrink: 0; width: 32px; height: 32px; }
.desktop-nav { display: flex; flex-wrap: wrap; align-items: center; justify-content: end; gap: 8px 28px; margin-left: auto; }
.desktop-nav a { color: rgb(var(--v-theme-secondary)); font-family: var(--font-mono); font-size: .875rem; text-decoration: none; transition: color .15s; }
.desktop-nav a:hover { color: rgb(var(--v-theme-primary)); }
.header-controls { display: flex; flex-shrink: 0; align-items: center; gap: 0; margin-left: auto; }
.mobile-menu-button { display: none; }
.mobile-navigation { height: 100%; min-height: 100%; padding: 20px; overflow-y: auto; }
.mobile-navigation > * { flex-shrink: 0; }
.navigation-dialog :deep(.v-overlay__content) { align-self: stretch; margin: 0 0 0 auto; height: 100dvh; max-height: 100%; max-width: 100%; }
.navigation-dialog :deep(.v-card) { border-radius: 0; }
.mobile-navigation-top { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.mobile-links { display: flex; flex-direction: column; gap: 8px; margin-block: 40px; }
.mobile-links a { display: block; padding: 12px 8px; color: rgb(var(--v-theme-on-surface)); text-decoration: none; font-size: 1.5rem; }
.mobile-preferences { display: flex; flex-wrap: wrap; gap: 12px; }
.mobile-preferences :deep(.v-btn) { height: 44px; min-height: 44px; }
@media (max-width: 959px) {
  .header-inner { min-height: 72px; gap: 8px; }
  .desktop-nav { display: none; }
  .header-controls { margin-left: auto; }
  .mobile-menu-button { display: inline-flex; }
}
@media (max-width: 399px) {
  .header-inner { gap: 0; }
  .header-controls :deep(.v-btn--icon) { width: 40px; height: 44px; }
  .wordmark { font-size: .875rem; gap: 4px; }
  .brand-mark { width: 28px; height: 28px; }
}
</style>
