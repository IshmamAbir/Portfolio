<template>
  <div class="language-selector">
    <v-btn v-if="!dropdownOnly" class="locale-button" :variant="variant" prepend-icon="mdi-translate" :aria-label="$t('ui.switch_language') + ': ' + otherLanguage.label" @click="$i18n.locale = otherLanguage.code">
      <span :lang="otherLanguage.code">{{ otherLanguage.label }}</span>
    </v-btn>
    <div v-if="dropdownOnly" class="locale-select" :class="{ 'locale-select-outlined': variant === 'outlined' }">
      <v-icon icon="mdi-translate" aria-hidden="true" />
      <select class="locale-select-control" :value="$i18n.locale" :aria-label="$t('header.language')" @change="$i18n.locale = $event.target.value">
        <option v-for="language in languages" :key="language.code" :value="language.code" :lang="language.code">{{ language.label }}</option>
      </select>
      <v-icon class="locale-select-chevron" icon="mdi-chevron-down" aria-hidden="true" />
    </div>
    <v-menu v-else ref="menu" v-model="open" location="bottom end" width="200" transition="fade-transition">
      <template #activator="{ props }">
        <v-btn v-bind="props" class="locale-dropdown" :variant="variant" :aria-label="$t('header.language')" @keydown.down.prevent="open = true" @keydown.up.prevent="open = true">
          <v-icon icon="mdi-chevron-down" />
        </v-btn>
      </template>
      <v-list ref="options" class="language-options" role="menu" :aria-label="$t('header.language')" @keydown.tab="closeMenu" @keydown.esc.stop.prevent="closeMenu">
        <v-list-item v-for="language in languages" :key="language.code" class="language-option" tag="button" type="button" role="menuitemradio" :aria-checked="$i18n.locale === language.code" :active="$i18n.locale === language.code" active-color="primary" :append-icon="$i18n.locale === language.code ? 'mdi-check' : undefined" @click="selectLanguage(language.code)">
          <v-list-item-title><span :lang="language.code">{{ language.label }}</span></v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>
  </div>
</template>

<script>
export default {
  name: "AppLanguageSelector",
  props: {
    variant: { type: String, default: "text" },
    dropdownOnly: Boolean,
  },
  data: () => ({
    open: false,
    languages: [
      { code: "en", label: "English" },
      { code: "ja", label: "日本語" },
    ],
  }),
  computed: {
    otherLanguage() { return this.languages.find(language => language.code !== this.$i18n.locale) || this.languages[0]; },
  },
  watch: {
    async open(value) {
      if (!value) return;
      await this.$nextTick();
      // This Vuetify version updates nested overlay focus ownership on the next task.
      await new Promise(resolve => setTimeout(resolve, 0));
      if (!this.open) return;
      this.$refs.options?.$el.querySelector('[aria-checked="true"]')?.focus({ preventScroll: true });
    },
  },
  methods: {
    selectLanguage(locale) {
      this.$i18n.locale = locale;
      this.open = false;
      this.$refs.menu.activatorEl?.focus({ preventScroll: true });
    },
    closeMenu() {
      this.open = false;
      this.$refs.menu.activatorEl?.focus({ preventScroll: true });
    },
  },
};
</script>

<style scoped>
.language-selector { display: inline-flex; flex-shrink: 0; align-items: center; }
.locale-button { min-width: 0; min-height: 44px; padding-inline: 2px; font-size: .875rem; }
.locale-button :deep(.v-btn__prepend) { margin-inline: 0 2px; }
.locale-dropdown { min-width: 24px; width: 24px; min-height: 44px; padding: 0; }
.locale-select { position: relative; display: inline-flex; align-items: center; min-height: 44px; padding-inline: 8px; border-radius: 8px; font-size: .875rem; }
.locale-select-outlined { border: 1px solid currentColor; }
.locale-select-control { min-height: 44px; padding: 0 24px 0 4px; appearance: none; border: 0; border-radius: 4px; background: transparent; color: inherit; font: inherit; cursor: pointer; }
.locale-select-control option { background: rgb(var(--v-theme-surface)); color: rgb(var(--v-theme-on-surface)); }
.locale-select-chevron { position: absolute; right: 8px; pointer-events: none; }
.language-selector :deep(.v-icon) { font-size: 18px; width: 18px; height: 18px; }
.language-options { border: 1px solid rgb(var(--v-theme-outline)); border-radius: 8px; }
.language-option { width: 100%; min-height: 44px; text-align: start; }
</style>
